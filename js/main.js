import { initHeroThreeBackground } from './three-bg.js'
import { PORTFOLIO } from './data/portfolio.js'

const getPageLang = () => {
  if (typeof document === 'undefined') return 'en'
  const lang = document.documentElement.getAttribute('lang') || document.documentElement.lang || ''
  return lang.toLowerCase().startsWith('el') ? 'el' : 'en'
}

const I18N = {
  en: {
    projectType: { saas: 'SaaS / Internal', websites: 'Client website', opensource: 'Open source', research: 'Research' },
    publication: 'Publication',
    live: 'Live',
    repo: 'Repo',
    highlights: 'Highlights',
    tech: 'Tech',
    close: 'Close',
    items: (n) => `${n} items`,
    skillGroup: { backend: 'Backend', frontend: 'Frontend', databases: 'Databases', analytics: 'Analytics', devops: 'DevOps' },
  },
  el: {
    projectType: { saas: 'SaaS / Εσωτερικό', websites: 'Ιστοσελίδα πελάτη', opensource: 'Ανοιχτός κώδικας', research: 'Έρευνα' },
    publication: 'Δημοσίευση',
    live: 'Online',
    repo: 'Repo',
    highlights: 'Σημαντικά',
    tech: 'Τεχνολογίες',
    close: 'Κλείσιμο',
    items: (n) => `${n} στοιχεία`,
    skillGroup: { backend: 'Backend', frontend: 'Frontend', databases: 'Βάσεις δεδομένων', analytics: 'Analytics', devops: 'DevOps' },
  },
}

const t = (key, subkey) => {
  const lang = getPageLang()
  const map = I18N[lang] || I18N.en
  const val = subkey ? map[key]?.[subkey] : map[key]
  return typeof val === 'function' ? val : val != null ? String(val) : ''
}

const getProjectLocale = (project) => {
  const lang = getPageLang()
  if (lang === 'el') return project.el || project.en
  return project.en || project.el
}

const PROFILE = {
  links: {
    github: 'https://github.com/Lefyd24',
    linkedin: 'https://www.linkedin.com/in/eleftherios-fthenos',
    email: 'mailto:contact@fthenos.work',
  },

}

const byType = (projects, type) => projects.filter((p) => p.type === type)

const safe = (s) => (typeof s === 'string' ? s : '')

const prefersDarkTheme = () => {
  if (typeof window === 'undefined') return false
  return Boolean(window.matchMedia?.('(prefers-color-scheme: dark)')?.matches)
}

const setTheme = (theme) => {
  if (typeof document === 'undefined') return
  const isDark = theme === 'dark'
  document.documentElement.classList.toggle('dark', isDark)
  refreshSkillIcons()
  try {
    window.localStorage?.setItem('theme', isDark ? 'dark' : 'light')
  } catch {
    // ignore
  }
}

const initTheme = () => {
  let saved = ''
  try {
    saved = safe(window.localStorage?.getItem('theme'))
  } catch {
    saved = ''
  }

  const theme = saved === 'dark' || saved === 'light' ? saved : prefersDarkTheme() ? 'dark' : 'light'
  setTheme(theme)

  const toggle = document.getElementById('theme-toggle')
  const speedDialTheme = document.getElementById('speed-dial-theme')

  const handleThemeToggle = () => {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
    setTheme(next)
  }

  if (toggle) toggle.addEventListener('click', handleThemeToggle)
  if (speedDialTheme) speedDialTheme.addEventListener('click', handleThemeToggle)
}

const tagKey = (tag) => safe(tag).toLowerCase().replace(/\s+/g, ' ').trim()

/* Icons come from the Iconify API, which serves dozens of icon sets from one
   endpoint — wide enough that every tag here has a real logo instead of the
   generic placeholder the previous single-set source fell back to.
   `mono` marks an icon that ships as a single shape: it needs an explicit
   [light, dark] colour or it renders black-on-black in dark mode. */
const SKILL_ICONS = {
  python: { id: 'logos:python' },
  django: { id: 'logos:django-icon' },
  flask: { id: 'simple-icons:flask', mono: ['#0f172a', '#e2e8f0'] },
  fastapi: { id: 'logos:fastapi-icon' },
  celery: { id: 'simple-icons:celery', mono: ['#37814a', '#5fbf7d'] },
  'rest apis': { id: 'mdi:api', mono: ['#475569', '#94a3b8'] },
  etl: { id: 'mdi:database-sync', mono: ['#475569', '#94a3b8'] },
  javascript: { id: 'logos:javascript' },
  html5: { id: 'logos:html-5' },
  'html/css': { id: 'logos:html-5' },
  css3: { id: 'logos:css-3' },
  bootstrap: { id: 'logos:bootstrap' },
  'pages cms': { id: 'simple-icons:markdown', mono: ['#0f172a', '#e2e8f0'] },
  'sql server': { id: 'devicon:microsoftsqlserver' },
  'azure sql (edw)': { id: 'devicon:microsoftsqlserver' },
  mysql: { id: 'logos:mysql' },
  redis: { id: 'logos:redis' },
  mongodb: { id: 'logos:mongodb' },
  sparksql: { id: 'logos:apache-spark' },
  'power bi': { id: 'logos:microsoft-power-bi' },
  'advanced excel': { id: 'vscode-icons:file-type-excel' },
  excel: { id: 'vscode-icons:file-type-excel' },
  'qlik sense': { id: 'logos:qlik' },
  azure: { id: 'logos:microsoft-azure' },
  'azure ad': { id: 'logos:microsoft-azure' },
  'microsoft entra id': { id: 'logos:microsoft-azure' },
  git: { id: 'logos:git-icon' },
  docker: { id: 'logos:docker-icon' },
  'power automate': { id: 'selfhst:microsoft-power-automate' },
  react: { id: 'logos:react' },
  vite: { id: 'logos:vitejs' },
  typescript: { id: 'logos:typescript-icon' },
  tailwind: { id: 'logos:tailwindcss-icon' },
  'cloudflare pages': { id: 'logos:cloudflare-icon' },
  streamlit: { id: 'logos:streamlit' },
  jupyter: { id: 'logos:jupyter' },
  numpy: { id: 'logos:numpy' },
  pandas: { id: 'logos:pandas' },
  'pandas/numpy': { id: 'logos:pandas' },
  postman: { id: 'logos:postman-icon' },
}

const isDarkTheme = () => Boolean(document?.documentElement?.classList?.contains('dark'))

/* Deterministic hue per label, so a tag keeps the same monogram colour between
   renders and across the two language pages. */
const hashHue = (text) => {
  let h = 0
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) % 360
  return h
}

const monogramText = (tag) => {
  const label = safe(tag).trim()
  if (!label) return '?'
  const upper = label.replace(/[^A-Za-z0-9]/g, '')
  if (/^[A-Z0-9]{2,3}$/.test(upper)) return upper
  const words = label.split(/[\s/&-]+/).filter(Boolean)
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase()
  return label.slice(0, 2).toUpperCase()
}

/* Last-resort icon: an inline SVG monogram as a data URI. Nothing to download
   and nothing to 404, so a tag with no logo anywhere still renders as a
   deliberate-looking badge rather than a broken image. */
const monogramIconUrl = (tag) => {
  const text = monogramText(tag)
  const hue = hashHue(tagKey(tag))
  const dark = isDarkTheme()
  const bg = dark ? `hsl(${hue} 38% 26%)` : `hsl(${hue} 72% 92%)`
  const fg = dark ? `hsl(${hue} 70% 82%)` : `hsl(${hue} 55% 32%)`
  const size = text.length > 2 ? 16 : 20
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">` +
    `<rect width="48" height="48" rx="12" fill="${bg}"/>` +
    `<text x="24" y="24" fill="${fg}" font-family="system-ui,-apple-system,Segoe UI,sans-serif" ` +
    `font-size="${size}" font-weight="700" text-anchor="middle" dominant-baseline="central">${text}</text>` +
    `</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

/* Tags that name a product with a home page become links wherever they're shown
   as a full label (skills grid, project modal) — card tags stay plain text so
   they don't compete with the card's own click target. */
const TAG_LINKS = {
  'pages cms': 'https://pagescms.org/',
}

const tagHref = (tag) => TAG_LINKS[tagKey(tag)] || null

const skillIconUrl = (tag) => {
  const icon = SKILL_ICONS[tagKey(tag)]
  if (!icon) return monogramIconUrl(tag)

  const [prefix, name] = icon.id.split(':')
  const color = icon.mono ? `?color=${encodeURIComponent(icon.mono[isDarkTheme() ? 1 : 0])}` : ''
  return `https://api.iconify.design/${prefix}/${name}.svg${color}`
}

/* The icon set is remote, so a fetch can still fail (offline, blocked, a set
   renamed upstream). Swap in the monogram once and drop the handler so a
   failing data URI can't loop. */
const attachSkillIconFallback = (img, tag) => {
  img.addEventListener(
    'error',
    () => {
      img.src = monogramIconUrl(tag)
    },
    { once: true },
  )
}

/* Theme-dependent icons (monochrome logos and monograms) are baked into the URL,
   so they have to be rebuilt when the user flips the theme rather than only on
   first paint. */
const refreshSkillIcons = () => {
  document.querySelectorAll('img[data-skill-icon]').forEach((img) => {
    const tag = img.getAttribute('data-skill-icon')
    img.src = skillIconUrl(tag)
    attachSkillIconFallback(img, tag)
  })
}

const SVG_NS = 'http://www.w3.org/2000/svg'

const elSvg = (tag, attrs = {}, children = []) => {
  const node = document.createElementNS(SVG_NS, tag)
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.setAttribute('class', v)
    else if (k === 'style') node.setAttribute('style', v)
    else if (v !== undefined && v !== null) node.setAttribute(k, String(v))
  }
  for (const child of children) {
    if (child === null || child === undefined) continue
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child)
  }
  return node
}

const iconSvg = (id) => {
  const common = 'h-4 w-4 shrink-0'

  if (id === 'external') {
    return elSvg(
      'svg',
      { class: common, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', style: 'color: inherit' },
      [
        elSvg('path', {
          d: 'M14 5h5v5m0-5L10 14',
          stroke: 'currentColor',
          'stroke-width': '2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
        elSvg('path', {
          d: 'M5 10v9a1 1 0 0 0 1 1h9',
          stroke: 'currentColor',
          'stroke-width': '2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
      ],
    )
  }

  if (id === 'github') {
    return elSvg(
      'svg',
      { class: common, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', style: 'color: inherit' },
      [
        elSvg('path', {
          d: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.77.6-3.35-1.18-3.35-1.18a2.64 2.64 0 0 0-1.1-1.46c-.9-.62.07-.6.07-.6a2.09 2.09 0 0 1 1.52 1.03 2.12 2.12 0 0 0 2.9.83c.05-.53.27-1.02.62-1.42-2.21-.25-4.54-1.1-4.54-4.9 0-1.08.39-1.97 1.03-2.66-.1-.26-.45-1.28.1-2.67 0 0 .84-.27 2.75 1.02a9.47 9.47 0 0 1 5 0c1.9-1.29 2.75-1.02 2.75-1.02.55 1.39.2 2.41.1 2.67.64.69 1.03 1.58 1.03 2.66 0 3.8-2.34 4.65-4.57 4.9.36.31.68.92.68 1.86v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2Z',
          fill: 'currentColor',
        }),
      ],
    )
  }

  if (id === 'doc') {
    return elSvg(
      'svg',
      { class: common, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', style: 'color: inherit' },
      [
        elSvg('path', {
          d: 'M7 3h7l3 3v15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z',
          stroke: 'currentColor',
          'stroke-width': '2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
        elSvg('path', {
          d: 'M14 3v4h4',
          stroke: 'currentColor',
          'stroke-width': '2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
        elSvg('path', {
          d: 'M9 13h6M9 17h6',
          stroke: 'currentColor',
          'stroke-width': '2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
      ],
    )
  }

  return iconSvg('external')
}

const el = (tag, attrs = {}, children = []) => {
  const node = document.createElement(tag)

  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v
    else if (k === 'text') node.textContent = String(v)
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v)
    else if (v !== undefined && v !== null) node.setAttribute(k, String(v))
  }

  for (const child of children) {
    if (child === null || child === undefined) continue
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child)
  }

  return node
}

const getProjectTypeLabel = (type) => {
  const label = t('projectType', type)
  return label || safe(type)
}

const getProjectLinks = (project) => {
  const links = []
  if (project.url) links.push({ label: t('live'), href: project.url })
  if (project.repo && project.repoPublic) links.push({ label: t('repo'), href: project.repo })
  if (project.publicationUrl) links.push({ label: t('publication'), href: project.publicationUrl })
  return links
}

const projectLinkFrom = (project) => {
  //if (project.type === 'websites' && project.url) return { label: 'Live', href: project.url }
  if (project.repo && project.repoPublic) return { label: 'Repo', href: project.repo }
  if (project.type === 'research' && project.repo && project.repoPublic) return { label: 'Repo', href: project.repo }
  return null
}

const linkIconFor = (label) => {
  const key = safe(label).toLowerCase()
  if (key === 'repo') return 'github'
  if (key === 'publication') return 'doc'
  return 'external'
}

const getLiveLink = (project) => {
  if (!project?.url) return null
  return { label: t('live'), href: project.url }
}

const renderLiveButton = (link, title) => {
  const base =
    'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-navy-500/25'
  const styles =
    'bg-navy-500/10 text-navy-600 ring-1 ring-navy-400/30 hover:bg-navy-500/20 hover:text-navy-700 dark:bg-navy-500/20 dark:text-navy-400 dark:ring-navy-400/25 dark:hover:bg-navy-500/30'

  return el(
    'a',
    {
      class: `${base} ${styles}`,
      href: link.href,
      target: '_blank',
      rel: 'noreferrer',
      onClick: (e) => e.stopPropagation(),
      onKeyDown: (e) => e.stopPropagation(),
      'aria-label': `${link.label} link for ${title}`,
    },
    [iconSvg('external'), el('span', { text: link.label })],
  )
}

const renderLinkButton = (link, title, variant = 'solid') => {
  const base =
    'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-navy-500/25'
  const styles =
    variant === 'ghost'
      ? 'bg-slate-50 text-slate-700 ring-1 ring-slate-200 hover:bg-white hover:text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700 dark:hover:bg-slate-700'
      : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100'

  return el(
    'a',
    {
      class: `${base} ${styles}`,
      href: link.href,
      target: '_blank',
      rel: 'noreferrer',
      onClick: (e) => e.stopPropagation(),
      onKeyDown: (e) => e.stopPropagation(),
      'aria-label': `${link.label} link for ${title}`,
    },
    [iconSvg(linkIconFor(link.label)), el('span', { text: link.label })],
  )
}

const openProjectModal = (project) => {
  const modal = document.getElementById('project-modal')
  if (!modal) return

  const p = getProjectLocale(project) || {}
  const title = safe(p.title)
  const summary = safe(p.summary)
  const description = safe(p.description)
  const details = Array.isArray(p.details) ? p.details : []
  const tags = Array.isArray(p.tagsFull) ? p.tagsFull : Array.isArray(p.tags) ? p.tags : []
  const links = getProjectLinks(project)

  const setText = (id, value) => {
    const node = document.getElementById(id)
    if (!node) return
    node.textContent = value
  }

  const setHtmlVisibility = (id, isVisible) => {
    const node = document.getElementById(id)
    if (!node) return
    node.classList.toggle('hidden', !isVisible)
  }

  setText('modal-eyebrow', getProjectTypeLabel(project.type))
  setText('modal-title', title || 'Project')
  setText('modal-summary', summary)

  const headerLinks = document.getElementById('modal-header-links')
  if (headerLinks) {
    headerLinks.innerHTML = ''
    const liveLink = getLiveLink(project)
    links.slice(0, 3).forEach((l) => {
      const btn = l.href === project?.url && liveLink
        ? renderLiveButton(liveLink, title)
        : renderLinkButton(l, title, 'ghost')
      headerLinks.appendChild(btn)
    })
  }

  const descNode = document.getElementById('modal-description')
  if (descNode) descNode.textContent = description
  setHtmlVisibility('modal-description', Boolean(description))

  const mediaRoot = document.getElementById('modal-media')
  if (mediaRoot) {
    mediaRoot.innerHTML = ''
    if (project.video) {
      const video = el('video', {
        src: project.video,
        poster: project.image || '',
        class: 'h-full w-full bg-black object-contain',
        controls: true,
        playsInline: true,
        preload: 'none',
        'aria-label': `${title} demo video`,
      })
      mediaRoot.appendChild(el('div', { class: 'aspect-[16/9] bg-black' }, [video]))
      mediaRoot.classList.remove('hidden')
    } else if (project.image) {
      const img = el('img', {
        src: project.image,
        alt: `${title} preview`,
        class: 'h-full w-full object-cover object-top',
        loading: 'lazy',
      })
      img.onerror = () => img.remove()
      mediaRoot.appendChild(el('div', { class: 'aspect-[16/9] bg-slate-50' }, [img]))
      mediaRoot.classList.remove('hidden')
    } else {
      mediaRoot.classList.add('hidden')
    }
  }

  setHtmlVisibility('modal-details', details.length > 0)
  const detailsList = document.getElementById('modal-details-list')
  if (detailsList) {
    detailsList.innerHTML = ''
    details.slice(0, 8).forEach((d) => {
      detailsList.appendChild(
        el('li', { class: 'flex items-start gap-2' }, [
          el('span', { class: 'mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500' }),
          el('span', { text: d }),
        ]),
      )
    })
  }

  setHtmlVisibility('modal-tags', tags.length > 0)
  const tagsList = document.getElementById('modal-tags-list')
  if (tagsList) {
    tagsList.innerHTML = ''
    tags.slice(0, 16).forEach((t) => {
      const href = tagHref(t)
      const base =
        'rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700'
      tagsList.appendChild(
        href
          ? el('a', {
              class: `${base} transition hover:ring-slate-400 hover:underline underline-offset-2 dark:hover:ring-slate-500`,
              href,
              target: '_blank',
              rel: 'noopener noreferrer',
              text: t,
            })
          : el('span', { class: base, text: t }),
      )
    })
  }

  if (typeof modal.showModal === 'function') modal.showModal()
}

const renderProjectCard = (project) => {
  const p = getProjectLocale(project) || {}
  const title = safe(p.title)
  const summary = safe(p.summary)
  const tags = Array.isArray(p.tags) ? p.tags.slice(0, 6) : []
  const link = projectLinkFrom(project)
  const links = getProjectLinks(project)
  const liveLink = getLiveLink(project)
  const publicationUrl = safe(project.publicationUrl)
  const publicationPreviewText = safe(project.publicationPreviewText)
  const otherLinks = links.filter((l) => l.href !== project.url)

  return el(
    'article',
    {
      class:
        'reveal group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-navy-500/25 dark:bg-slate-900 dark:ring-slate-700',
      role: 'button',
      tabIndex: 0,
      onClick: () => openProjectModal(project),
      onKeyDown: (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return
        e.preventDefault()
        openProjectModal(project)
      },
      'aria-label': `Open details for ${title || 'project'}`,
    },
    [
      project.image
        ? (() => {
            const img = el('img', {
              src: project.image,
              alt: `${title} preview`,
              class: 'h-full w-full object-cover object-top',
              loading: 'lazy',
            })
            img.onerror = () => img.remove()
            return el('div', { class: 'aspect-[2/1] max-h-42 overflow-hidden bg-slate-50 dark:bg-slate-800' }, [img])
          })()
        : null,
      el('div', { class: 'flex flex-1 flex-col p-5' }, [
        el('div', { class: 'flex items-center justify-between gap-3' }, [
          el('h4', { class: 'min-w-0 flex-1 text-base font-semibold tracking-tight text-slate-900 dark:text-white', text: title || 'Project' }),
          el('div', { class: 'flex shrink-0 items-center gap-2' }, [
            liveLink ? el('div', { class: 'pointer-events-auto' }, [renderLiveButton(liveLink, title)]) : null,
            link ? renderLinkButton(link, title, 'ghost') : null,
          ]),
        ]),
        publicationUrl
          ? el(
              'a',
              {
                class:
                  'mt-4 block rounded-2xl bg-slate-50 p-3 ring-1 ring-navy-400/40 hover:bg-white focus:outline-none focus:ring-2 focus:ring-navy-500/25 dark:bg-slate-800 dark:ring-navy-400/30 dark:hover:bg-slate-700',
                href: publicationUrl,
                target: '_blank',
                rel: 'noreferrer',
                onClick: (e) => e.stopPropagation(),
                onKeyDown: (e) => e.stopPropagation(),
                'aria-label': `Open publication for ${title}`,
              },
              [
                el('div', { class: 'flex items-start justify-between gap-3' }, [
                  el('div', { class: 'flex items-center gap-2' }, [
                    el('div', { class: 'text-slate-700 dark:text-slate-100' }, [iconSvg('doc')]),
                    el('div', { class: 'text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400', text: t('publication') }),
                  ]),
                  el('div', { class: 'text-slate-500 dark:text-slate-400' }, [iconSvg('external')]),
                ]),
                el('div', {
                  class: 'mt-1 text-sm font-semibold text-slate-900 dark:text-white',
                  text: 'Optimization techniques for HConVRP',
                }),
                el('div', { class: 'mt-0.5 text-xs text-slate-600 dark:text-slate-300', text: 'doi.org/10.26219/heal.aueb.360' }),
                publicationPreviewText
                  ? el('div', { class: 'mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300', text: publicationPreviewText })
                  : null,
              ],
            )
          : null,
        el('p', { class: 'mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-200', text: summary }),
        otherLinks.length
          ? el(
              'div',
              { class: 'mt-4 flex flex-wrap gap-2' },
              otherLinks
                .slice(0, 3)
                .map((l) => el('div', { class: 'pointer-events-auto' }, [renderLinkButton(l, title, 'ghost')])),
            )
          : null,
        tags.length
          ? el(
              'div',
              { class: 'mt-auto flex flex-wrap gap-2 pt-4' },
              tags.map((t) =>
                el('span', {
                  class:
                    'rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700',
                  text: t,
                }),
              ),
            )
          : null,
      ]),
    ],
  )
}

const renderExperienceItem = (job) => {
  const bullets = Array.isArray(job.bullets) ? job.bullets : []

  return el(
    'li',
    { class: 'reveal rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700' },
    [
      el('div', { class: 'flex flex-wrap items-center justify-between gap-2' }, [
        el('div', { class: 'text-sm font-semibold text-slate-900 dark:text-white', text: safe(job.title) }),
        el('div', { class: 'text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400', text: safe(job.date) }),
      ]),
      el('div', { class: 'mt-1 text-sm font-medium text-slate-700 dark:text-slate-200', text: safe(job.company) }),
      bullets.length
        ? el(
            'ul',
            { class: 'mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300' },
            bullets.slice(0, 4).map((b) =>
              el('li', { class: 'flex items-start gap-2' }, [
                el('span', { class: 'mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500' }),
                el('span', { text: b }),
              ]),
            ),
          )
        : null,
    ],
  )
}

const skillIconImg = (tag) => {
  const img = el('img', {
    src: skillIconUrl(tag),
    alt: '',
    class: 'h-5 w-5 shrink-0',
    loading: 'lazy',
    width: 20,
    height: 20,
    'data-skill-icon': tag,
  })
  attachSkillIconFallback(img, tag)
  return img
}

const renderSkillGroup = (group) => {
  const tags = Array.isArray(group.tags) ? group.tags : []
  const label = group.id ? group.id : 'Skills'
  const labelText = t('skillGroup', label) || String(label)
  const itemsText = typeof t('items') === 'function' ? t('items')(tags.length) : `${tags.length} items`

  return el('div', { class: 'reveal rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700' }, [
    el('div', { class: 'flex items-center justify-between gap-3' }, [
      el('h3', { class: 'text-sm font-semibold text-slate-900 dark:text-white', text: labelText }),
      el('span', { class: 'text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400', text: itemsText }),
    ]),
    el(
      'div',
      { class: 'mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2' },
      tags.map((t) =>
        el(
          tagHref(t) ? 'a' : 'div',
          {
            class: `flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700${
              tagHref(t) ? ' transition hover:ring-slate-400 dark:hover:ring-slate-500' : ''
            }`,
            href: tagHref(t) || undefined,
            target: tagHref(t) ? '_blank' : undefined,
            rel: tagHref(t) ? 'noopener noreferrer' : undefined,
          },
          [
            skillIconImg(t),
            el('span', { class: 'text-xs font-semibold text-slate-700 dark:text-slate-100', text: t }),
          ],
        ),
      ),
    ),
  ])
}

const normalizeProjects = (portfolio) => {
  if (!portfolio?.projects) return []
  return Object.values(portfolio.projects)
}

const applyLinks = () => {
  const setHref = (id, href) => {
    const a = document.getElementById(id)
    if (!a) return
    a.setAttribute('href', href)
  }

  setHref('contact-email', PROFILE.links.email)
  setHref('contact-linkedin', PROFILE.links.linkedin)
  setHref('contact-github', PROFILE.links.github)


}

const renderAll = () => {
  const projects = normalizeProjects(PORTFOLIO)

  const saas = byType(projects, 'saas')
  const websites = byType(projects, 'websites')
  const opensource = byType(projects, 'opensource')
  const research = byType(projects, 'research')

  const saasRoot = document.getElementById('work-saas')
  const websitesRoot = document.getElementById('work-websites')
  const opensourceRoot = document.getElementById('work-opensource')
  const researchRoot = document.getElementById('work-research')

  if (saasRoot) saas.forEach((p) => saasRoot.appendChild(renderProjectCard(p)))
  if (websitesRoot) websites.forEach((p) => websitesRoot.appendChild(renderProjectCard(p)))
  if (opensourceRoot) opensource.forEach((p) => opensourceRoot.appendChild(renderProjectCard(p)))
  if (researchRoot) research.forEach((p) => researchRoot.appendChild(renderProjectCard(p)))

  const experienceRoot = document.getElementById('experience-list')
  if (experienceRoot) PORTFOLIO.experience.forEach((j) => experienceRoot.appendChild(renderExperienceItem(j)))

  const skillsRoot = document.getElementById('skills-grid')
  if (skillsRoot) PORTFOLIO.skills.forEach((g) => skillsRoot.appendChild(renderSkillGroup(g)))

  const year = document.getElementById('year')
  if (year) year.textContent = String(new Date().getFullYear())
}

const initScrollAnimations = () => {
  if (!window.gsap || !window.ScrollTrigger) return

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) return

  window.gsap.registerPlugin(window.ScrollTrigger)

  const rootScroller = document.getElementById('scroll-root')

  const revealTargets = Array.from(document.querySelectorAll('.reveal'))
  if (!revealTargets.length) return

  revealTargets.forEach((target) => {
    window.gsap.fromTo(
      target,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        ease: 'power2.out',
        duration: 0.9,
        scrollTrigger: {
          trigger: target,
          start: 'top 86%',
          end: 'top 60%',
          scrub: 1,
          scroller: rootScroller || undefined,
        },
      },
    )
  })
}

const initModalDismiss = () => {
  const modal = document.getElementById('project-modal')
  if (!modal) return

  // Stop the demo video when the dialog closes (Esc, backdrop, or close button)
  modal.addEventListener('close', () => {
    modal.querySelectorAll('video').forEach((v) => v.pause())
  })

  modal.addEventListener('click', (e) => {
    if (e.target !== modal) return
    try {
      modal.close()
    } catch {
      // ignore
    }
  })
}

const initSpeedDial = () => {
  const trigger = document.getElementById('speed-dial-trigger')
  const menu = document.getElementById('speed-dial-menu')
  const iconMenu = document.getElementById('speed-dial-icon-menu')
  const iconClose = document.getElementById('speed-dial-icon-close')
  const items = document.querySelectorAll('.speed-dial-item')

  if (!trigger || !menu) return

  const open = () => {
    menu.classList.remove('opacity-0', 'pointer-events-none', 'invisible')
    menu.classList.add('opacity-100', 'pointer-events-auto', 'visible')
    menu.setAttribute('data-open', '')
    iconMenu?.classList.add('hidden')
    iconClose?.classList.remove('hidden')
    trigger?.setAttribute('aria-expanded', 'true')
  }

  const close = () => {
    menu.classList.add('opacity-0', 'pointer-events-none', 'invisible')
    menu.classList.remove('opacity-100', 'pointer-events-auto', 'visible')
    menu.removeAttribute('data-open')
    iconMenu?.classList.remove('hidden')
    iconClose?.classList.add('hidden')
    trigger?.setAttribute('aria-expanded', 'false')
  }

  const toggle = () => {
    const isOpen = trigger?.getAttribute('aria-expanded') === 'true'
    if (isOpen) close()
    else open()
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation()
    toggle()
  })

  items.forEach((item) => {
    item.addEventListener('click', () => close())
  })

  const themeBtn = document.getElementById('speed-dial-theme')
  if (themeBtn) {
    themeBtn.addEventListener('click', (e) => {
      e.stopPropagation()
      close()
    })
  }

  document.addEventListener('click', (e) => {
    const dial = document.getElementById('speed-dial')
    if (!dial?.contains(e.target)) close()
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close()
  })
}

const initLangDropdown = () => {
  const trigger = document.getElementById('lang-dropdown-trigger')
  const menu = document.getElementById('lang-dropdown-menu')
  const chevron = document.getElementById('lang-dropdown-chevron')
  const container = document.getElementById('lang-dropdown')

  if (!trigger || !menu || !container) return

  const open = () => {
    menu.setAttribute('data-open', '')
    trigger.setAttribute('aria-expanded', 'true')
    chevron?.classList.add('rotate-180')
  }

  const close = () => {
    menu.removeAttribute('data-open')
    trigger.setAttribute('aria-expanded', 'false')
    chevron?.classList.remove('rotate-180')
  }

  const toggle = () => {
    const isOpen = trigger.getAttribute('aria-expanded') === 'true'
    if (isOpen) close()
    else open()
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation()
    toggle()
  })

  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) close()
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close()
  })
}

const boot = () => {
  initTheme()
  applyLinks()
  renderAll()
  initScrollAnimations()
  initModalDismiss()
  initSpeedDial()
  initLangDropdown()

  initHeroThreeBackground('hero-canvas')
}

document.addEventListener('DOMContentLoaded', boot)

