import fs from 'fs/promises'
import path from 'path'
import { SITE } from './site-config.js'

const escapeXml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** @param {string} date YYYY-MM-DD */
const formatRfc822 = (date) => new Date(`${date}T00:00:00Z`).toUTCString()

/**
 * @param {{
 *   base: string
 *   locale: 'en' | 'el'
 *   items: { slug: string, title: string, description: string, date: string }[]
 *   listTitle: string
 *   listSubtitle: string
 *   channelLink: string
 *   selfLink: string
 *   lastBuildDate: string
 * }} opts
 */
const buildRssXml = ({ base, locale, items, listTitle, listSubtitle, channelLink, selfLink, lastBuildDate }) => {
  const feedPrefix = locale === 'el' ? '/el/feed' : '/feed'
  const language = locale === 'el' ? 'el' : 'en'
  const title = `${SITE.author.name} — ${listTitle}`
  const sorted = [...items].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

  const lines = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
    `  <channel>`,
    `    <title>${escapeXml(title)}</title>`,
    `    <link>${escapeXml(channelLink)}</link>`,
    `    <description>${escapeXml(listSubtitle)}</description>`,
    `    <language>${escapeXml(language)}</language>`,
    `    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(selfLink)}" rel="self" type="application/rss+xml" />`,
  ]

  for (const item of sorted) {
    const itemUrl = `${base}${feedPrefix}/${item.slug}/`
    lines.push(`    <item>`)
    lines.push(`      <title>${escapeXml(item.title)}</title>`)
    lines.push(`      <link>${escapeXml(itemUrl)}</link>`)
    lines.push(`      <guid isPermaLink="true">${escapeXml(itemUrl)}</guid>`)
    lines.push(`      <pubDate>${escapeXml(formatRfc822(item.date))}</pubDate>`)
    lines.push(`      <description>${escapeXml(item.description)}</description>`)
    lines.push(`    </item>`)
  }

  lines.push(`  </channel>`)
  lines.push(`</rss>`)
  return lines.join('\n')
}

/**
 * @param {string} rootDir
 * @param {{
 *   base: string
 *   en: { slug: string, title: string, description: string, date: string }[]
 *   el: { slug: string, title: string, description: string, date: string }[]
 * }} param1
 */
export const writeRss = async (rootDir, { base, en, el }) => {
  const lastBuildDate = new Date().toUTCString()

  const enXml = buildRssXml({
    base,
    locale: 'en',
    items: en,
    listTitle: SITE.ui.en.listTitle,
    listSubtitle: SITE.ui.en.listSubtitle,
    channelLink: `${base}/feed/`,
    selfLink: `${base}/feed.xml`,
    lastBuildDate,
  })

  const elXml = buildRssXml({
    base,
    locale: 'el',
    items: el,
    listTitle: SITE.ui.el.listTitle,
    listSubtitle: SITE.ui.el.listSubtitle,
    channelLink: `${base}/el/feed/`,
    selfLink: `${base}/el/feed.xml`,
    lastBuildDate,
  })

  await fs.writeFile(path.join(rootDir, 'feed.xml'), enXml, 'utf8')
  await fs.mkdir(path.join(rootDir, 'el'), { recursive: true })
  await fs.writeFile(path.join(rootDir, 'el', 'feed.xml'), elXml, 'utf8')
}
