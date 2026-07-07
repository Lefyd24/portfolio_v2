import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { glob } from 'glob'
import { parseArticleMarkdown, slugifyTag } from './lib/markdown-parser.js'
import { buildArticleHtml, buildArticleListHtml, buildTagListHtml } from './lib/html-generator.js'
import { writeSitemap } from './lib/sitemap-generator.js'
import { writeRss } from './lib/rss-generator.js'
import { SITE } from './lib/site-config.js'
import { renderArticleOgPng } from './lib/article-og-image.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.join(__dirname, '..')
const contentRoot = path.join(rootDir, 'content/feed')

const exists = async (p) => {
  try {
    await fs.access(p)
    return true
  } catch {
    return false
  }
}

/**
 * @param {string} mdPath
 * @param {string} ogImage
 * @param {string} slug
 */
const copyOgImageIfAny = async (mdPath, ogImage, slug) => {
  if (!ogImage || typeof ogImage !== 'string' || !ogImage.startsWith('./')) {
    return ''
  }
  const src = path.resolve(path.dirname(mdPath), ogImage)
  if (!(await exists(src))) return ''
  const destDir = path.join(rootDir, 'feed', slug, 'images')
  await fs.mkdir(destDir, { recursive: true })
  const dest = path.join(destDir, path.basename(src))
  await fs.copyFile(src, dest)
  const base = SITE.baseUrl.replace(/\/$/, '')
  return `${base}/feed/${slug}/images/${path.basename(src)}`
}

/**
 * Custom `ogImage` in front matter wins; otherwise generates `og-{locale}.png` (1200×630).
 * Files always live under `feed/{slug}/images/` (never `el/feed/...`): one asset folder per
 * post; Greek HTML still points at `/feed/{slug}/images/og-el.png` so both locales share URLs.
 *
 * @param {{ slug: string, en: object | null, el: object | null }} row
 * @param {'en'|'el'} locale
 */
const resolveArticleOg = async (row, locale) => {
  const base = SITE.baseUrl.replace(/\/$/, '')
  const p = row[locale]
  if (!p) return { url: '', knownSize: false }

  const mdPath = path.join(contentRoot, locale, `${row.slug}.md`)
  const og = p.frontmatter.ogImage
  if (og && typeof og === 'string' && og.startsWith('./')) {
    const copied = await copyOgImageIfAny(mdPath, og, row.slug)
    if (copied) return { url: copied, knownSize: false }
  }

  const outDir = path.join(rootDir, 'feed', row.slug, 'images')
  await fs.mkdir(outDir, { recursive: true })
  const outPath = path.join(outDir, `og-${locale}.png`)
  const headline = p.frontmatter.shareTitle || p.frontmatter.title
  try {
    const png = await renderArticleOgPng({
      locale,
      title: headline,
      description: p.frontmatter.description,
      authorName: p.frontmatter.author,
      dateIso: p.frontmatter.date,
    })
    await fs.writeFile(outPath, png)
    return { url: `${base}/feed/${row.slug}/images/og-${locale}.png`, knownSize: true }
  } catch (err) {
    console.error(`[build-feed] OG PNG failed for ${row.slug} (${locale}):`, err)
    return { url: '', knownSize: false }
  }
}

const writeIfChanged = async (filePath, html) => {
  await fs.mkdir(path.dirname(filePath), { recursive: true })
  let prev = ''
  try {
    prev = await fs.readFile(filePath, 'utf8')
  } catch {
    prev = ''
  }
  if (prev !== html) await fs.writeFile(filePath, html, 'utf8')
}

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const LATEST_START = '<!-- latest-article:start -->'
const LATEST_END = '<!-- latest-article:end -->'
const LATEST_CLASS =
  'inline-flex items-center text-wrap justify-center rounded-xl px-5 py-3 text-sm font-semibold text-navy-600 underline-offset-4 hover:underline dark:text-navy-400'

/**
 * Regenerate the hard-coded "latest article" teaser link on each homepage from
 * the newest article per locale. Skips gracefully when a file or its markers
 * are missing, and is idempotent thanks to `writeIfChanged`.
 * @param {string} rootDir
 * @param {{ en?: { slug: string, title: string } | null, el?: { slug: string, title: string } | null }} latest
 */
const updateHomepageLatest = async (rootDir, { en, el }) => {
  const targets = [
    { latest: en, file: path.join(rootDir, 'index.html'), href: (s) => `/feed/${s}/`, prefix: 'Latest: ' },
    { latest: el, file: path.join(rootDir, 'el', 'index.html'), href: (s) => `/el/feed/${s}/`, prefix: 'Τελευταίο άρθρο: ' },
  ]
  for (const { latest, file, href, prefix } of targets) {
    if (!latest) continue
    let prev = ''
    try {
      prev = await fs.readFile(file, 'utf8')
    } catch {
      continue
    }
    const startIdx = prev.indexOf(LATEST_START)
    const endIdx = prev.indexOf(LATEST_END)
    if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) continue
    const anchor =
      `\n              <a\n` +
      `                href="${href(latest.slug)}"\n` +
      `                class="${LATEST_CLASS}"\n` +
      `                >${prefix}${esc(latest.title)}</a\n` +
      `              >\n              `
    const before = prev.slice(0, startIdx + LATEST_START.length)
    const after = prev.slice(endIdx)
    const next = `${before}${anchor}${after}`
    await writeIfChanged(file, next)
  }
}

const collectSlugs = async () => {
  const enDir = path.join(contentRoot, 'en')
  const elDir = path.join(contentRoot, 'el')
  const enFiles = (await exists(enDir)) ? await glob('*.md', { cwd: enDir }) : []
  const elFiles = (await exists(elDir)) ? await glob('*.md', { cwd: elDir }) : []
  const set = new Set()
  for (const f of enFiles) set.add(f.replace(/\.md$/i, ''))
  for (const f of elFiles) set.add(f.replace(/\.md$/i, ''))
  return [...set].sort()
}

/**
 * @param {string} slug
 * @param {'en'|'el'} locale
 * @param {{ slug: string, en: Awaited<ReturnType<typeof parseArticleMarkdown>> | null, el: Awaited<ReturnType<typeof parseArticleMarkdown>> | null }} row
 */
const getRelated = (slug, locale, row, allRows) => {
  const cur = row[locale]
  if (!cur) return []
  const tags = new Set(cur.frontmatter.tags.map((t) => slugifyTag(t)))
  const candidates = allRows
    .filter((row) => row.slug !== slug && row[locale])
    .map((row) => {
      const p = row[locale]
      if (!p) return null
      const overlap = p.frontmatter.tags.some((t) => tags.has(slugifyTag(t)))
      if (!overlap) return null
      return {
        slug: row.slug,
        title: p.frontmatter.title,
        date: p.frontmatter.date,
        readingMinutes: p.frontmatter.readingTime,
      }
    })
    .filter(Boolean)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

  const related = candidates.slice(0, 3)
  if (related.length < 3) {
    const chosen = new Set(related.map((r) => r.slug))
    const fillers = allRows
      .filter((row) => row.slug !== slug && !chosen.has(row.slug) && row[locale])
      .map((row) => {
        const p = row[locale]
        return {
          slug: row.slug,
          title: p.frontmatter.title,
          date: p.frontmatter.date,
          readingMinutes: p.frontmatter.readingTime,
        }
      })
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    for (const f of fillers) {
      if (related.length >= 3) break
      related.push(f)
    }
  }
  return related
}

const run = async () => {
  await fs.rm(path.join(rootDir, 'feed'), { recursive: true, force: true })
  await fs.rm(path.join(rootDir, 'el', 'feed'), { recursive: true, force: true })
  await fs.rm(path.join(rootDir, 'articles'), { recursive: true, force: true })
  await fs.rm(path.join(rootDir, 'el', 'articles'), { recursive: true, force: true })

  const slugs = await collectSlugs()
  /** @type {{ slug: string, en: Awaited<ReturnType<typeof parseArticleMarkdown>> | null, el: Awaited<ReturnType<typeof parseArticleMarkdown>> | null }[]} */
  const rows = []

  for (const slug of slugs) {
    const enPath = path.join(contentRoot, 'en', `${slug}.md`)
    const elPath = path.join(contentRoot, 'el', `${slug}.md`)
    let en = null
    let el = null
    if (await exists(enPath)) {
      const raw = await fs.readFile(enPath, 'utf8')
      en = await parseArticleMarkdown(raw, enPath)
    }
    if (await exists(elPath)) {
      const raw = await fs.readFile(elPath, 'utf8')
      el = await parseArticleMarkdown(raw, elPath)
    }
    if (!en && !el) continue
    rows.push({ slug, en, el })
  }

  const base = SITE.baseUrl.replace(/\/$/, '')
  const defaultOg = `${base}${SITE.author.image}`

  for (const row of rows) {
    let ogEn = row.en ? await resolveArticleOg(row, 'en') : { url: '', knownSize: false }
    let ogEl = row.el ? await resolveArticleOg(row, 'el') : { url: '', knownSize: false }

    if (row.en && !ogEn.url && ogEl.url) ogEn = { url: ogEl.url, knownSize: ogEl.knownSize }
    if (row.el && !ogEl.url && ogEn.url) ogEl = { url: ogEn.url, knownSize: ogEn.knownSize }

    if (row.en && !ogEn.url) ogEn = { url: defaultOg, knownSize: false }
    if (row.el && !ogEl.url) ogEl = { url: defaultOg, knownSize: false }

    if (row.en) {
      const altPath = row.el ? `/el/feed/${row.slug}/` : null
      const related = getRelated(row.slug, 'en', row, rows)
      const html = await buildArticleHtml({
        locale: 'en',
        slug: row.slug,
        frontmatter: row.en.frontmatter,
        bodyHtml: row.en.html,
        alternatePath: altPath,
        related,
        ogImageUrl: ogEn.url,
        ogImageKnownSize: ogEn.knownSize,
      })
      await writeIfChanged(path.join(rootDir, 'feed', row.slug, 'index.html'), html)
    }

    if (row.el) {
      const altPath = row.en ? `/feed/${row.slug}/` : null
      const related = getRelated(row.slug, 'el', row, rows)
      const html = await buildArticleHtml({
        locale: 'el',
        slug: row.slug,
        frontmatter: row.el.frontmatter,
        bodyHtml: row.el.html,
        alternatePath: altPath,
        related,
        ogImageUrl: ogEl.url,
        ogImageKnownSize: ogEl.knownSize,
      })
      await writeIfChanged(path.join(rootDir, 'el', 'feed', row.slug, 'index.html'), html)
    }
  }

  const toCard = (locale, row) => {
    const p = row[locale]
    if (!p) return null
    return {
      slug: row.slug,
      title: p.frontmatter.title,
      description: p.frontmatter.description,
      date: p.frontmatter.date,
      readingMinutes: p.frontmatter.readingTime,
      tags: p.frontmatter.tags,
      featured: p.frontmatter.featured,
    }
  }

  const enCards = rows.map((r) => toCard('en', r)).filter(Boolean)
  const elCards = rows.map((r) => toCard('el', r)).filter(Boolean)

  const splitFeatured = (cards) => {
    const featured = cards.filter((c) => c.featured)
    const rest = cards.filter((c) => !c.featured)
    return { featured, rest }
  }

  const enSplit = splitFeatured(enCards)
  const elSplit = splitFeatured(elCards)

  const tagMapEn = new Map()
  const tagMapEl = new Map()
  const tagCountEn = new Map()
  const tagCountEl = new Map()
  for (const c of enCards) {
    const seen = new Set()
    for (const t of c.tags) {
      const s = slugifyTag(t)
      if (!tagMapEn.has(s)) tagMapEn.set(s, t)
      if (!seen.has(s)) {
        seen.add(s)
        tagCountEn.set(s, (tagCountEn.get(s) || 0) + 1)
      }
    }
  }
  for (const c of elCards) {
    const seen = new Set()
    for (const t of c.tags) {
      const s = slugifyTag(t)
      if (!tagMapEl.has(s)) tagMapEl.set(s, t)
      if (!seen.has(s)) {
        seen.add(s)
        tagCountEl.set(s, (tagCountEl.get(s) || 0) + 1)
      }
    }
  }

  const allTagSlugsEn = [...tagMapEn.entries()].map(([slug, label]) => ({ slug, label })).sort((a, b) => a.label.localeCompare(b.label))
  const allTagSlugsEl = [...tagMapEl.entries()].map(([slug, label]) => ({ slug, label })).sort((a, b) => a.label.localeCompare(b.label))

  const listEn = await buildArticleListHtml({
    locale: 'en',
    featured: enSplit.featured,
    rest: enSplit.rest,
    allTagSlugs: allTagSlugsEn,
  })
  await writeIfChanged(path.join(rootDir, 'feed', 'index.html'), listEn)

  const listEl = await buildArticleListHtml({
    locale: 'el',
    featured: elSplit.featured,
    rest: elSplit.rest,
    allTagSlugs: allTagSlugsEl,
  })
  await writeIfChanged(path.join(rootDir, 'el', 'feed', 'index.html'), listEl)

  /**
   * Indexable tag slugs per locale, used to drive the sitemap. A tag page is
   * noindexed (and thus excluded here) when it has fewer than 2 posts in that
   * locale. `hasAlternate` is true only when the OTHER locale's tag page is
   * itself indexable (same slug with >= 2 posts), so a reciprocal hreflang
   * cluster never points at a noindexed page.
   * @type {{ en: { slug: string, hasAlternate: boolean }[], el: { slug: string, hasAlternate: boolean }[] }}
   */
  const sitemapTagsByLocale = { en: [], el: [] }

  for (const [tagSlug, tagLabel] of tagMapEn) {
    const posts = enCards.filter((c) => c.tags.some((t) => slugifyTag(t) === tagSlug))
    const hasAlternate = (tagCountEl.get(tagSlug) || 0) >= 2
    const html = await buildTagListHtml({ locale: 'en', tagLabel, tagSlug, posts, hasAlternate })
    await writeIfChanged(path.join(rootDir, 'feed', 'tags', tagSlug, 'index.html'), html)
    if (posts.length >= 2) sitemapTagsByLocale.en.push({ slug: tagSlug, hasAlternate })
  }
  for (const [tagSlug, tagLabel] of tagMapEl) {
    const posts = elCards.filter((c) => c.tags.some((t) => slugifyTag(t) === tagSlug))
    const hasAlternate = (tagCountEn.get(tagSlug) || 0) >= 2
    const html = await buildTagListHtml({ locale: 'el', tagLabel, tagSlug, posts, hasAlternate })
    await writeIfChanged(path.join(rootDir, 'el', 'feed', 'tags', tagSlug, 'index.html'), html)
    if (posts.length >= 2) sitemapTagsByLocale.el.push({ slug: tagSlug, hasAlternate })
  }

  await writeSitemap(rootDir, {
    feedEntries: rows.map((r) => ({
      slug: r.slug,
      en: r.en ? { lastModified: r.en.frontmatter.lastModified } : undefined,
      el: r.el ? { lastModified: r.el.frontmatter.lastModified } : undefined,
    })),
    tagSlugsByLocale: sitemapTagsByLocale,
  })

  await writeRss(rootDir, {
    base,
    en: enCards.map((c) => ({ slug: c.slug, title: c.title, description: c.description, date: c.date })),
    el: elCards.map((c) => ({ slug: c.slug, title: c.title, description: c.description, date: c.date })),
  })

  const byDateDesc = (cards) => [...cards].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
  const latestEn = byDateDesc(enCards)[0]
  const latestEl = byDateDesc(elCards)[0]
  await updateHomepageLatest(rootDir, {
    en: latestEn ? { slug: latestEn.slug, title: latestEn.title } : null,
    el: latestEl ? { slug: latestEl.slug, title: latestEl.title } : null,
  })

  console.log(
    `Built ${rows.length} feed entry pair(s), sitemap, RSS feeds, and tag pages. ` +
      `Latest EN: ${latestEn ? latestEn.slug : '—'}, EL: ${latestEl ? latestEl.slug : '—'}.`
  )
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
