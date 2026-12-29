/* Skill/tech logos. Shared by the browser (theme refresh, modal) and the Node
   home build (static HTML), so it must stay DOM-free.

   Icons come from the Iconify API, which serves many icon sets from one
   endpoint, so every tag here gets a real logo. `mono` marks an icon that ships
   as a single shape: it needs an explicit [light, dark] colour or it renders
   black-on-black in dark mode. */
export const SKILL_ICONS = {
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
  sanity: { id: 'simple-icons:sanity', mono: ['#0f172a', '#e2e8f0'] },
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

const str = (s) => (typeof s === 'string' ? s : '')

export const tagKey = (tag) => str(tag).toLowerCase().replace(/\s+/g, ' ').trim()

/* Deterministic hue per label, so a tag keeps the same monogram colour between
   renders and across both language pages. */
const hashHue = (text) => {
  let h = 0
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) % 360
  return h
}

const monogramText = (tag) => {
  const label = str(tag).trim()
  if (!label) return '?'
  const upper = label.replace(/[^A-Za-z0-9]/g, '')
  if (/^[A-Z0-9]{2,3}$/.test(upper)) return upper
  const words = label.split(/[\s/&-]+/).filter(Boolean)
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase()
  return label.slice(0, 2).toUpperCase()
}

/* Last-resort icon: an inline SVG monogram as a data URI. Nothing to download
   and nothing to 404, so a tag with no logo still renders as a badge. */
export const monogramIconUrl = (tag, dark = false) => {
  const text = monogramText(tag)
  const hue = hashHue(tagKey(tag))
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

export const skillIconUrl = (tag, dark = false) => {
  const icon = SKILL_ICONS[tagKey(tag)]
  if (!icon) return monogramIconUrl(tag, dark)
  const [prefix, name] = icon.id.split(':')
  const color = icon.mono ? `?color=${encodeURIComponent(icon.mono[dark ? 1 : 0])}` : ''
  return `https://api.iconify.design/${prefix}/${name}.svg${color}`
}

/* Only icons whose URL changes with the theme need rebuilding on toggle. */
export const isThemeDependent = (tag) => {
  const icon = SKILL_ICONS[tagKey(tag)]
  return !icon || Boolean(icon.mono)
}

/* Tags that name a product with a home page become links where they are shown
   as a full label (skills list, project modal). */
export const TAG_LINKS = {
  'pages cms': 'https://pagescms.org/',
}

export const tagHref = (tag) => TAG_LINKS[tagKey(tag)] || null
