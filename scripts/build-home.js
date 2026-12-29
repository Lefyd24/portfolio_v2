/* Renders the homepage in both languages (index.html, el/index.html) and
   llms.txt from js/data/portfolio.js + scripts/lib/home-content.js.
   Everything a crawler or AI assistant needs is in the static HTML; js/main.js
   only adds the modal, scroll-spy and motion. Run before build:feed, which
   refreshes the "latest article" block. */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { PORTFOLIO } from '../js/data/portfolio.js'
import { skillIconUrl, SKILL_ICONS, tagKey } from '../js/lib/skill-icons.js'
import { HOME } from './lib/home-content.js'
import { buildSiteHeader } from './lib/site-header.js'
import { SITE } from './lib/site-config.js'
import { LATEST_START, LATEST_END, extractLatestBlock } from './lib/latest-article.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.join(__dirname, '..')
const BASE = SITE.baseUrl.replace(/\/$/, '')
const EMAIL = 'contact@fthenos.work'

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const jsonLd = (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c')

const pad = (n) => String(n).padStart(2, '0')
const loc = (item, locale) => item[locale] || item.en

const ICON = {
  external:
    '<svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 3.5h7v7M12.5 3.5 4 12"/></svg>',
  plus: '<svg class="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:rotate-90" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>',
  play: '<svg class="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5z"/></svg>',
  close:
    '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  linkedin:
    '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  github:
    '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.18c0 .31.21.68.8.56A11.53 11.53 0 0 0 23.5 12.02C23.5 5.74 18.27.5 12 .5Z"/></svg>',
  githubSmall:
    '<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.18c0 .31.21.68.8.56A11.53 11.53 0 0 0 23.5 12.02C23.5 5.74 18.27.5 12 .5Z"/></svg>',
  rss: '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 11a8 8 0 0 1 8 8M5 5a14 14 0 0 1 14 14"/><circle cx="6" cy="18" r="1.3" fill="currentColor" stroke="none"/></svg>',
}

const tagList = (tags, extra = '') =>
  tags.length
    ? `<ul class="tag-list ${extra}">${tags.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>`
    : ''

const extLink = (href, label, cls = 'text-link') =>
  `<a class="${cls} relative z-10" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}${ICON.external}</a>`

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

/* Stretched button: the title is the accessible control, its ::after covers
   the card so the whole card is clickable; real links sit above it (z-10). */
const openButton = (key, title, C) =>
  `<button type="button" class="card-open" data-project="${esc(key)}" aria-haspopup="dialog" aria-label="${esc(C.work.openDetails(title))}">${esc(title)}</button>`

const sectionHead = (index, id, title, intro) => `
        <div class="mx-auto max-w-2xl" data-reveal>
          <h2 id="${id}-title" class="section-title">${esc(title)}</h2>
          ${intro ? `<p class="section-intro">${esc(intro)}</p>` : ''}
        </div>`

const dot = '<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-500 dark:bg-navy-400" aria-hidden="true"></span>'

/* ---------- sections ---------- */

const renderHero = (C) => {
  const h = C.hero
  return `
      <section id="top" class="hero relative flex min-h-dvh items-center overflow-hidden pb-16 pt-28 md:pt-24" aria-labelledby="hero-title">
        <canvas id="hero-canvas" class="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-70 dark:opacity-90" aria-hidden="true"></canvas>
        <div class="relative mx-auto w-full max-w-5xl px-4 md:px-6">
          <div class="mx-auto max-w-2xl">
            <p class="hero-step text-xs font-semibold uppercase tracking-[0.22em] text-slate-600 dark:text-slate-400" style="--d:0ms">${esc(h.eyebrow)}</p>
            <h1 id="hero-title" class="hero-step mt-4 text-4xl font-semibold tracking-tight text-ink-950 dark:text-white md:text-6xl" style="--d:80ms">${esc(h.name)}</h1>
            <p class="hero-step mt-5 text-base leading-relaxed text-slate-700 dark:text-slate-200 md:text-lg" style="--d:160ms">${esc(h.lead)}</p>
            <p class="hero-step mt-3 text-sm font-medium text-slate-600 dark:text-slate-300" style="--d:220ms">${esc(h.availability)}</p>
            <div class="hero-step mt-7 flex flex-wrap items-center gap-3" style="--d:280ms">
              <a href="#work" class="btn-primary">${esc(h.ctaPrimary)}</a>
              <a href="#contact" class="btn-secondary">${esc(h.ctaSecondary)}</a>
            </div>
            <div class="mt-10 grid gap-3 sm:grid-cols-3">
              ${h.cards
                .map(
                  ([label, title, text], i) => `<div class="hero-step glass-card card-glass-lift rounded-2xl p-4" style="--d:${360 + i * 70}ms">
                <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">${esc(label)}</p>
                <p class="mt-2 text-sm font-semibold text-slate-900 dark:text-white">${esc(title)}</p>
                <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">${esc(text)}</p>
              </div>`,
                )
                .join('\n              ')}
            </div>
            <a href="#about" class="hero-step mt-10 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-ink-950 dark:text-slate-400 dark:hover:text-white" style="--d:600ms">${esc(h.scroll)}<span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>`
}

const renderAbout = (C) => {
  const a = C.about
  const factValue = (v) =>
    typeof v === 'string'
      ? esc(v)
      : `<a class="text-link !inline" href="${esc(v.href)}" target="_blank" rel="noopener">${esc(v.text)}<span class="ml-1 inline-block align-[-1px]">${ICON.external}</span></a>`

  return `
      <section id="about" class="section" aria-labelledby="about-title">
        <div class="mx-auto max-w-5xl px-4 md:px-6">
          <h2 id="about-title" class="section-title" data-reveal>${esc(a.title)}</h2>
          <div class="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div class="space-y-5 text-base leading-relaxed text-slate-700 dark:text-slate-200 lg:col-span-7" data-reveal>
              ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n              ')}
            </div>
            <div class="lg:col-span-5" data-reveal style="--d:120ms">
              <h3 class="label">${esc(a.factsTitle)}</h3>
              <dl class="mt-3 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                ${a.facts
                  .map(
                    ([k, v]) => `<div class="grid grid-cols-[7rem_1fr] gap-4 py-3.5 text-sm">
                  <dt class="text-slate-600 dark:text-slate-400">${esc(k)}</dt>
                  <dd class="font-medium text-slate-900 dark:text-slate-100">${factValue(v)}</dd>
                </div>`,
                  )
                  .join('\n                ')}
              </dl>
            </div>
          </div>

          <div class="mt-16">
            <h3 class="label" data-reveal>${esc(a.servicesTitle)}</h3>
            <ol class="services mt-5 grid border-t border-slate-200 dark:border-slate-800 md:grid-cols-3">
              ${a.services
                .map(
                  (x, i) => `<li class="service" data-reveal style="--d:${i * 90}ms">
                <p class="text-sm tabular-nums text-slate-500 dark:text-slate-400" aria-hidden="true">${pad(i + 1)}</p>
                <h4 class="mt-5 text-lg font-semibold tracking-tight text-ink-950 dark:text-white">${esc(x.title)}</h4>
                <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(x.text)}</p>
                <a class="text-link mt-auto self-start pt-5 text-sm" href="${x.href}">${esc(x.linkLabel)}</a>
              </li>`,
                )
                .join('\n              ')}
            </ol>
          </div>
        </div>
      </section>`
}

/* Original card design: image (if any), title + Live/Repo buttons, summary, tags.
   The title is a button whose ::after covers the card, so the whole card opens
   the modal; the Live/Repo links sit above it. */
/* Tech badge with the tool's logo when one exists (no monogram noise). */
const techBadge = (t) => {
  const known = SKILL_ICONS[tagKey(t)]
  const icon = known
    ? `<img src="${esc(skillIconUrl(t, false))}" data-skill-icon="${esc(t)}" alt="" width="14" height="14" loading="lazy" decoding="async" />`
    : ''
  return `<li class="tech-badge">${icon}${esc(t)}</li>`
}

const liveButton = (href, label) =>
  `<a class="chip-live relative z-10" href="${esc(href)}" target="_blank" rel="noopener">${ICON.external}<span>${esc(label)}</span></a>`

const ghostButton = (href, label, icon) =>
  `<a class="chip-ghost relative z-10" href="${esc(href)}" target="_blank" rel="noopener">${icon}<span>${esc(label)}</span></a>`

/* `solo`: the card is alone on its row, so it spans both columns; with an image,
   the image sits beside the text from lg up instead of growing to full width. */
const renderProjectCard = (key, p, C, i, solo) => {
  const t = loc(p, C.htmlLang)
  const repo = p.repo && p.repoPublic ? ghostButton(p.repo, C.work.repo, ICON.githubSmall) : ''
  const span = solo ? ` md:col-span-2${p.image ? ' lg:grid lg:grid-cols-[1.2fr_1fr]' : ''}` : ''
  const media = solo ? ' lg:aspect-auto lg:min-h-[266px]' : ''
  return `<article class="card card-app card-lift spotlight group relative flex flex-col overflow-hidden${span}" data-reveal="card" style="--d:${(i % 2) * 110}ms">
              ${
                p.image
                  ? `<div class="card-media relative aspect-[2/1] overflow-hidden bg-slate-100 dark:bg-slate-800${media}">
                <img class="absolute inset-0 h-full w-full object-cover object-top" src="${esc(p.image)}" alt="${esc(C.work.screenshotAlt(t.title))}" width="1200" height="600" loading="lazy" decoding="async" />
                <span class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900/25 to-transparent" aria-hidden="true"></span>
              </div>`
                  : ''
              }
              <div class="flex flex-1 flex-col p-5 md:p-6">
                <div class="flex items-start justify-between gap-3">
                  <h4 class="min-w-0 flex-1 pt-1 text-base font-semibold tracking-tight text-slate-900 dark:text-white md:text-[17px]">${openButton(key, t.title, C)}</h4>
                  <div class="flex shrink-0 items-center gap-2">${p.url ? liveButton(p.url, C.work.live) : ''}${repo}</div>
                </div>
                ${
                  p.publicationUrl
                    ? `<a class="pub-box relative z-10 mt-4 block rounded-xl border border-navy-400/30 bg-slate-50 p-3 dark:bg-slate-800" href="${esc(p.publicationUrl)}" target="_blank" rel="noopener">
                  <span class="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400"><span>${esc(C.work.publication)}</span>${ICON.external}</span>
                  <span class="mt-1 block text-sm font-semibold text-slate-900 dark:text-white">Optimization techniques for HConVRP</span>
                  <span class="mt-0.5 block text-xs text-slate-600 dark:text-slate-300">doi.org/10.26219/heal.aueb.360</span>
                </a>`
                    : ''
                }
                <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(t.summary)}</p>
                <ul class="mt-auto flex flex-wrap gap-1.5 pt-5">${t.tags.slice(0, 6).map(techBadge).join('')}</ul>
              </div>
            </article>`
}

const renderWork = (C) => {
  const w = C.work
  const entries = Object.entries(PORTFOLIO.projects)
  const group = (type) => {
    const g = w.groups[type]
    const items = entries.filter(([, p]) => p.type === type)
    return `
          <div id="${g.id}" class="mt-12" role="region" aria-labelledby="${g.id}-title">
            <div class="mx-auto flex max-w-2xl items-center gap-4" data-reveal>
              <h3 id="${g.id}-title" class="label text-sm">${esc(g.title)}</h3>
              <span class="h-px flex-1 bg-slate-200 dark:bg-slate-800" aria-hidden="true"></span>
            </div>
            <div class="mt-5 grid gap-4 md:grid-cols-2">
              ${items.map(([k, p], i) => renderProjectCard(k, p, C, i, i === items.length - 1 && i % 2 === 0)).join('\n              ')}
            </div>
          </div>`
  }
  return `
      <section id="work" class="section" aria-labelledby="work-title">
        <div class="mx-auto max-w-5xl px-4 md:px-6">
          ${sectionHead('', 'work', w.title, w.intro)}
          ${['saas', 'websites', 'opensource', 'research'].map(group).join('\n')}
        </div>
      </section>`
}

/* Months between two YYYY-MM values, inclusive (Jan to Mar = 3 months). */
const monthsBetween = (start, end) => {
  const [sy, sm] = start.split('-').map(Number)
  const now = new Date()
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  return Math.max((ey - sy) * 12 + (em - sm) + 1, 1)
}

const initials = (name) =>
  name
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

/* Roles grouped by company, so a promotion path reads as one block. */
const renderExperience = (C) => {
  const e = C.experience
  const dateTime = (job) => `${job.start}${job.end ? `/${job.end}` : ''}`
  const groups = []
  for (const job of PORTFOLIO.experience) {
    const last = groups[groups.length - 1]
    if (last && last.company === job.company) last.jobs.push(job)
    else groups.push({ company: job.company, jobs: [job] })
  }
  const duration = (job) => {
    const m = monthsBetween(job.start, job.end)
    return e.duration(Math.floor(m / 12), m % 12)
  }
  const span = (jobs) => {
    const first = jobs[jobs.length - 1]
    const ongoing = jobs.some((j) => !j.end)
    const startLabel = loc(first, C.htmlLang).date.split('–')[0].trim()
    const endLabel = ongoing ? e.present : loc(jobs[0], C.htmlLang).date.split('–')[1].trim()
    return `${startLabel} – ${endLabel}`
  }

  return `
      <section id="experience" class="section" aria-labelledby="experience-title">
        <div class="mx-auto max-w-5xl px-4 md:px-6">
          ${sectionHead('', 'experience', e.title, e.intro)}
          <div class="xp-timeline mx-auto mt-12 max-w-3xl">
            <span class="xp-fill" aria-hidden="true"></span>
            <ol class="space-y-14">
              ${groups
                .map(
                  (g) => `<li class="xp-company">
                <div class="xp-company-head" data-reveal>
                  <span class="xp-node" aria-hidden="true">${esc(initials(g.company))}</span>
                  <h3 class="text-lg font-semibold tracking-tight text-ink-950 dark:text-white">${esc(g.company)}</h3>
                  <p class="mt-0.5 text-sm text-slate-600 dark:text-slate-400">${esc(span(g.jobs))}${g.jobs.length > 1 ? ` · ${esc(e.roles(g.jobs.length))}` : ''}</p>
                </div>
                <ol class="mt-6 space-y-4">
                  ${g.jobs
                    .map((job, i) => {
                      const t = loc(job, C.htmlLang)
                      return `<li class="xp-role${job.end ? '' : ' is-current'}" data-reveal style="--d:${Math.min(i, 3) * 70}ms">
                    <span class="xp-dot" aria-hidden="true"></span>
                    <article class="card card-lift p-5">
                      <div class="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                        <h4 class="text-[15px] font-semibold text-slate-900 dark:text-white">${esc(t.title)}</h4>
                      </div>
                      <p class="mt-1 text-sm text-slate-600 dark:text-slate-400"><time datetime="${esc(dateTime(job))}">${job.end ? esc(t.date) : `${esc(t.date.split('–')[0].trim())} – <span class="font-semibold text-navy-600 dark:text-navy-400">${esc(e.present)}</span>`}</time><span class="px-1.5 text-slate-400" aria-hidden="true">·</span>${esc(duration(job))}</p>
                      <ul class="mt-3.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                        ${t.bullets.map((b) => `<li class="flex items-start gap-2">${dot}<span>${esc(b)}</span></li>`).join('\n                        ')}
                      </ul>
                    </article>
                  </li>`
                    })
                    .join('\n                  ')}
                </ol>
              </li>`,
                )
                .join('\n              ')}
            </ol>
          </div>
        </div>
      </section>`
}

const renderSkills = (C) => {
  const s = C.skills
  return `
      <section id="skills" class="section" aria-labelledby="skills-title">
        <div class="mx-auto max-w-5xl px-4 md:px-6">
          ${sectionHead('', 'skills', s.title, s.intro)}
          <div class="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            ${PORTFOLIO.skills
              .map(
                (g, i) => `<div class="card p-5" data-reveal style="--d:${(i % 2) * 80}ms">
              <div class="flex items-center justify-between gap-3">
                <h3 class="text-sm font-semibold text-slate-900 dark:text-white">${esc(s.groups[g.id] || g.id)}</h3>
                <span class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">${esc(s.items(g.tags.length))}</span>
              </div>
              <ul class="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                ${g.tags
                  .map(
                    (tag) =>
                      `<li class="tile skill-chip flex items-center gap-2 px-3 py-2"><img class="h-5 w-5 shrink-0" src="${esc(skillIconUrl(tag, false))}" data-skill-icon="${esc(tag)}" alt="" width="20" height="20" loading="lazy" decoding="async" /><span class="text-xs font-semibold text-slate-700 dark:text-slate-100">${esc(tag)}</span></li>`,
                  )
                  .join('\n                ')}
              </ul>
            </div>`,
              )
              .join('\n            ')}
          </div>
        </div>
      </section>`
}

const renderWriting = (C, latestInner) => {
  const w = C.writing
  const prefix = C.htmlLang === 'el' ? '/el' : ''
  return `
      <section id="writing" class="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 md:py-20" aria-labelledby="writing-title">
        <div class="mx-auto grid max-w-5xl gap-10 px-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:px-6 md:items-end">
          <div data-reveal>
            <h2 id="writing-title" class="text-3xl font-semibold tracking-tight text-ink-950 dark:text-white">${esc(w.title)}</h2>
            <p class="mt-3 max-w-md text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">${esc(w.text)}</p>
          </div>
          <div class="flex flex-col gap-6" data-reveal style="--d:100ms">
            ${LATEST_START}
            ${latestInner}
            ${LATEST_END}
            <div class="flex flex-wrap gap-x-6 gap-y-3">
              <a class="text-link" href="${prefix}/feed/">${esc(w.all)}</a>
              <a class="text-link" href="${prefix}/feed.xml" type="application/rss+xml">${esc(w.rss)}</a>
            </div>
          </div>
        </div>
      </section>`
}

const renderContact = (C) => {
  const c = C.contact
  const arrow =
    '<svg class="ml-auto h-5 w-5 shrink-0 text-slate-400 transition duration-300 group-hover:translate-x-0.5 group-hover:text-navy-600 dark:group-hover:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>'
  const iconBox =
    'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-500/10 text-navy-600 ring-1 ring-navy-500/20 transition duration-300 group-hover:bg-navy-500 group-hover:text-white dark:bg-sky-400/10 dark:text-sky-400 dark:ring-sky-400/20 dark:group-hover:bg-sky-500 dark:group-hover:text-white'
  const socialCard = (name, href, icon, handle) => `<a href="${esc(href)}" target="_blank" rel="noopener me" class="group flex items-center gap-4 rounded-3xl glass-card p-6 transition duration-300 card-glass-lift spotlight">
                <span class="${iconBox}">${icon.replace('h-5 w-5', 'h-6 w-6')}</span>
                <span class="min-w-0">
                  <span class="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">${name}</span>
                  <span class="mt-0.5 block truncate text-sm font-semibold text-slate-900 dark:text-white">${esc(handle)}</span>
                </span>
                ${arrow}
              </a>`

  return `
      <section id="contact" class="section" aria-labelledby="contact-title">
        <div class="mx-auto max-w-5xl px-4 md:px-6">
          <div class="max-w-2xl" data-reveal>
            <h2 id="contact-title" class="section-title">${esc(c.title)}</h2>
            <p class="section-intro">${esc(c.text)}</p>
          </div>

          <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal style="--d:100ms">
            <a href="mailto:${EMAIL}" class="email-card group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-navy-500 to-navy-700 p-6 text-white shadow-lg ring-1 ring-navy-600/40 sm:col-span-2 sm:min-h-[196px]">
              <span aria-hidden="true" class="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/10 blur-2xl"></span>
              <span aria-hidden="true" class="pointer-events-none absolute -bottom-14 right-10 h-36 w-36 rounded-full bg-sky-400/20 blur-2xl"></span>
              <span class="relative flex items-center justify-between">
                <span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
                  <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>
                </span>
                <svg class="h-6 w-6 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5 19.5 4.5m0 0H8.25m11.25 0v11.25" /></svg>
              </span>
              <span class="relative mt-6 block">
                <span class="block text-xs font-semibold uppercase tracking-[0.2em] text-white/75">Email</span>
                <span class="mt-1 block text-lg font-semibold sm:text-xl">${esc(c.email)}</span>
                <span class="mt-2 block text-sm text-white/75">${esc(c.emailNote)}</span>
              </span>
            </a>

            <div class="flex flex-col justify-between rounded-3xl glass-card p-6">
              <span class="inline-flex items-center gap-2 self-start rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-500/30 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/30">
                <span class="relative flex h-2 w-2" aria-hidden="true">
                  <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70 motion-reduce:animate-none"></span>
                  <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
                ${esc(c.available)}
              </span>
              <div class="mt-6">
                <p class="text-sm font-semibold text-slate-900 dark:text-white">${esc(c.openTitle)}</p>
                <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">${esc(c.openText)}</p>
              </div>
            </div>

            ${socialCard('LinkedIn', SITE.author.links.linkedin, ICON.linkedin, 'eleftherios-fthenos')}
            ${socialCard('GitHub', SITE.author.links.github, ICON.github, 'Lefyd24')}

            <div class="flex items-center gap-4 rounded-3xl glass-card p-6">
              <span class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-500/10 text-slate-600 ring-1 ring-slate-400/20 dark:bg-slate-400/10 dark:text-slate-300 dark:ring-slate-400/20">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
              </span>
              <div class="min-w-0">
                <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">${esc(c.basedLabel)}</p>
                <p class="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">${esc(c.basedValue)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>`
}

const renderFooter = (C) => `
    <footer class="border-t border-slate-200 py-8 dark:border-slate-800">
      <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 text-sm md:px-6 text-slate-600 dark:text-slate-400">
        <p>© <span id="year">${new Date().getFullYear()}</span> ${esc(C.hero.name)} · ${esc(C.footer.rights)}</p>
        <a class="text-link" href="#top">${esc(C.footer.top)}</a>
      </div>
    </footer>`

const renderModal = (C) => `
    <dialog id="project-modal" class="project-modal" aria-labelledby="modal-title">
      <div class="modal-head">
        <div class="min-w-0">
          <p id="modal-type" class="label"></p>
          <h2 id="modal-title" class="mt-1 text-lg font-semibold tracking-tight text-slate-900 dark:text-white md:text-xl"></h2>
        </div>
        <form method="dialog" class="shrink-0">
          <button class="modal-close" aria-label="${esc(C.modal.close)}" title="${esc(C.modal.close)}">${ICON.close}</button>
        </form>
      </div>
      <div class="modal-body space-y-6 px-5 pb-6 pt-5 md:px-6">
        <div id="modal-media" class="overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700" hidden></div>
        <div id="modal-links" class="flex flex-wrap gap-2" hidden></div>
        <p id="modal-description" class="text-sm leading-relaxed text-slate-700 dark:text-slate-200"></p>
        <section id="modal-details-wrap" hidden>
          <h3 class="label">${esc(C.modal.highlights)}</h3>
          <ul id="modal-details" class="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200"></ul>
        </section>
        <section id="modal-tags-wrap" hidden>
          <h3 class="label">${esc(C.modal.tech)}</h3>
          <ul id="modal-tags" class="mt-3 flex flex-wrap gap-2"></ul>
        </section>
      </div>
    </dialog>`

/* ---------- structured data ---------- */

const buildJsonLd = (C) => {
  const url = `${BASE}${C.path}`
  const person = {
    '@type': 'Person',
    '@id': `${BASE}/#person`,
    name: 'Lefteris Fthenos',
    alternateName: ['Eleftherios Fthenos', 'Λευτέρης Φθενός', 'Ελευθέριος Φθενός'],
    givenName: 'Lefteris',
    familyName: 'Fthenos',
    jobTitle: 'Business Analytics Assistant Manager',
    description:
      C.htmlLang === 'el'
        ? 'Full stack developer και υπεύθυνος business analytics στον όμιλο Mitsis, στο Ηράκλειο Κρήτης. Πλατφόρμες Django/FastAPI, Power BI και ιστοσελίδες.'
        : 'Full stack developer and business analytics lead at Mitsis Group in Heraklion, Crete. Builds Django/FastAPI business platforms, Power BI reporting and websites.',
    url: `${BASE}/`,
    image: `${BASE}/public/og-image.png`,
    email: `mailto:${EMAIL}`,
    worksFor: { '@type': 'Organization', name: 'Mitsis Group' },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Athens University of Economics and Business',
      alternateName: 'AUEB',
      sameAs: 'https://www.aueb.gr/',
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'MSc in Business Analytics',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Athens University of Economics and Business' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'BSc in Accounting and Finance',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Athens University of Economics and Business' },
      },
    ],
    address: { '@type': 'PostalAddress', addressLocality: 'Heraklion', addressRegion: 'Crete', addressCountry: 'GR' },
    knowsLanguage: ['el', 'en'],
    knowsAbout: [
      'Full Stack Development',
      'Business Analytics',
      'Business Intelligence',
      'Power BI',
      'Python',
      'Django',
      'FastAPI',
      'SQL',
      'ETL',
      'Workflow automation',
      'Website development',
      'Hospitality technology',
    ],
    sameAs: [SITE.author.links.linkedin, SITE.author.links.github],
  }

  const works = Object.values(PORTFOLIO.projects).map((p) => {
    const t = loc(p, C.htmlLang)
    const base = { name: t.title, description: t.summary, creator: { '@id': `${BASE}/#person` } }
    if (p.type === 'websites') return { '@type': 'WebSite', ...base, url: p.url }
    if (p.type === 'opensource')
      return { '@type': 'SoftwareSourceCode', ...base, codeRepository: p.repo, url: p.url, programmingLanguage: ['Python', 'TypeScript'] }
    if (p.publicationUrl)
      return { '@type': 'CreativeWork', ...base, url: p.repo, citation: p.publicationUrl }
    if (p.type === 'research') return { '@type': 'CreativeWork', ...base, url: p.repo }
    return { '@type': 'CreativeWork', ...base, keywords: t.tags.join(', ') }
  })

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${BASE}/#website`,
        url: `${BASE}/`,
        name: 'Lefteris Fthenos',
        inLanguage: ['en', 'el'],
        publisher: { '@id': `${BASE}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#webpage`,
        url,
        name: C.title,
        description: C.description,
        inLanguage: C.htmlLang,
        isPartOf: { '@id': `${BASE}/#website` },
        mainEntity: { '@id': `${BASE}/#person` },
        dateModified: new Date().toISOString().slice(0, 10),
      },
      person,
      {
        '@type': 'ItemList',
        '@id': `${url}#work`,
        name: C.work.title,
        itemListElement: works.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
      },
      ...C.about.services.map((s) => ({
        '@type': 'Service',
        name: s.title,
        description: s.text,
        provider: { '@id': `${BASE}/#person` },
        areaServed: 'Worldwide',
        availableLanguage: ['el', 'en'],
      })),
    ],
  }
}

/* ---------- page ---------- */

const renderPage = (locale, latestInner) => {
  const C = HOME[locale]
  const url = `${BASE}${C.path}`
  const header = buildSiteHeader({ locale, onHome: true, switchUrl: C.altPath, maxWidth: 'max-w-5xl' })

  return `<!doctype html>
<html lang="${C.htmlLang}">
  <head>
    <meta charset="UTF-8" />
    <script>if(location.hostname==='fthenos.work'){location.replace('https://www.fthenos.work'+location.pathname+location.search+location.hash)}</script>
    <script>(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark')}catch(e){}setTimeout(function(){if(!window.__siteReady)d.classList.remove('js')},2500)})()</script>
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${esc(C.title)}</title>
    <meta name="description" content="${esc(C.description)}" />
    <meta name="author" content="Lefteris Fthenos" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta name="format-detection" content="telephone=no" />
    <meta name="color-scheme" content="light dark" />
    <meta name="theme-color" content="#f8fafc" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#050b14" media="(prefers-color-scheme: dark)" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${BASE}/" />
    <link rel="alternate" hreflang="el" href="${BASE}/el/" />
    <link rel="alternate" hreflang="x-default" href="${BASE}/" />
    <link rel="alternate" type="application/rss+xml" title="${esc(C.rssTitle)}" href="${BASE}${locale === 'el' ? '/el' : ''}/feed.xml" />
    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content="Lefteris Fthenos" />
    <meta property="og:title" content="${esc(C.title)}" />
    <meta property="og:description" content="${esc(C.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="${C.ogLocale}" />
    <meta property="og:locale:alternate" content="${C.ogLocaleAlt}" />
    <meta property="og:image" content="${BASE}/public/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(C.ogImageAlt)}" />
    <meta property="profile:first_name" content="Lefteris" />
    <meta property="profile:last_name" content="Fthenos" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(C.title)}" />
    <meta name="twitter:description" content="${esc(C.description)}" />
    <meta name="twitter:image" content="${BASE}/public/og-image.png" />
    <meta name="twitter:image:alt" content="${esc(C.ogImageAlt)}" />
    <link rel="icon" href="/public/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/public/favicon.ico" sizes="any" />
    <link rel="apple-touch-icon" href="/public/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Commissioner:wght@400..700&display=swap" />
    <script type="importmap">{"imports":{"three":"https://unpkg.com/three@0.174.0/build/three.module.js"}}</script>
    <link rel="stylesheet" href="/public/output.css" />
    <script type="application/ld+json">
${jsonLd(buildJsonLd(C))}
    </script>
  </head>
  <body class="bg-slate-50 font-sans text-ink-950 antialiased dark:bg-ink-950 dark:text-slate-100">
    <a href="#main" class="skip-link">${esc(C.skip)}</a>
    ${header}

    <main id="main" tabindex="-1">
${renderHero(C)}
${renderAbout(C)}
${renderWork(C)}
${renderExperience(C)}
${renderSkills(C)}
${renderWriting(C, latestInner)}
${renderContact(C)}
    </main>
${renderFooter(C)}
${renderModal(C)}

    <script type="module" src="/js/main.js"></script>
  </body>
</html>
`
}

/* ---------- llms.txt (plain-language summary for AI assistants) ---------- */

const renderLlmsTxt = () => {
  const C = HOME.en
  const projects = Object.values(PORTFOLIO.projects)
  const line = (p) => {
    const t = p.en
    const link = p.url || (p.repoPublic ? p.repo : '') || p.publicationUrl || ''
    return `- ${link ? `[${t.title}](${link})` : t.title}: ${t.summary}`
  }
  const byType = (type) => projects.filter((p) => p.type === type).map(line).join('\n')
  return `# Lefteris Fthenos

> ${C.description}

${C.hero.lead}

${C.about.paragraphs.join('\n\n')}

## Contact

- Email: ${EMAIL}
- LinkedIn: ${SITE.author.links.linkedin}
- GitHub: ${SITE.author.links.github}
- Location: Heraklion, Crete, Greece (GMT+2). Works remotely with clients anywhere.
- Languages: Greek (native), English (C2)

## Services

${C.about.services.map((s) => `- ${s.title}: ${s.text}`).join('\n')}

## Client websites

${byType('websites')}

## Internal platforms at Mitsis Group (private)

${byType('saas')}

## Open source

${byType('opensource')}

## Research

${byType('research')}

## Experience

${PORTFOLIO.experience.map((j) => `- ${j.en.date}: ${j.en.title}, ${j.company}`).join('\n')}

## Pages

- [Homepage (English)](${BASE}/)
- [Homepage (Greek)](${BASE}/el/)
- [Feed: essays and notes](${BASE}/feed/)
- [RSS](${BASE}/feed.xml)
`
}

/* ---------- write ---------- */

const writeIfChanged = async (file, content) => {
  await fs.mkdir(path.dirname(file), { recursive: true })
  let prev = ''
  try {
    prev = await fs.readFile(file, 'utf8')
  } catch {
    prev = ''
  }
  if (prev !== content) {
    await fs.writeFile(file, content, 'utf8')
    console.log(`[build-home] wrote ${path.relative(rootDir, file)}`)
  }
}

const fallbackLatest = (locale) => {
  const C = HOME[locale]
  const href = locale === 'el' ? '/el/feed/' : '/feed/'
  return `<a href="${href}" class="latest-link group block">
              <span class="block text-sm text-slate-600 dark:text-slate-400">${esc(C.writing.latestLabel)}</span>
              <span class="link-draw mt-1 inline text-lg font-semibold leading-snug text-ink-950 dark:text-white md:text-xl">${esc(C.writing.all)}</span>
            </a>`
}

const main = async () => {
  for (const locale of ['en', 'el']) {
    const file = path.join(rootDir, locale === 'el' ? 'el/index.html' : 'index.html')
    let prev = ''
    try {
      prev = await fs.readFile(file, 'utf8')
    } catch {
      prev = ''
    }
    /* Keep the block build-feed last wrote, as long as it is in the current format. */
    const kept = extractLatestBlock(prev)
    const latest = kept.includes('latest-link') ? kept : fallbackLatest(locale)
    await writeIfChanged(file, renderPage(locale, latest))
  }
  await writeIfChanged(path.join(rootDir, 'llms.txt'), renderLlmsTxt())
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
