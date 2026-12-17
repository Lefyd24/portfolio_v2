/* Shared by build-home (initial render) and build-feed (refresh after a new
   post). Everything between the markers on the homepage is replaced. */
export const LATEST_START = '<!-- latest-article:start -->'
export const LATEST_END = '<!-- latest-article:end -->'

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** @param {{ href: string, title: string, label: string }} p */
export const renderLatestLink = ({ href, title, label }) =>
  `<a href="${esc(href)}" class="latest-link group block">
              <span class="block text-sm text-slate-600 dark:text-slate-400">${esc(label)}</span>
              <span class="link-draw mt-1 inline text-lg font-semibold leading-snug text-ink-950 dark:text-white md:text-xl">${esc(title)}</span>
            </a>`

/**
 * Replace the block between the markers in `html`. Returns `html` unchanged
 * when the markers are missing.
 * @param {string} html
 * @param {string} inner
 */
export const replaceLatestBlock = (html, inner) => {
  const startIdx = html.indexOf(LATEST_START)
  const endIdx = html.indexOf(LATEST_END)
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) return html
  return `${html.slice(0, startIdx + LATEST_START.length)}\n            ${inner}\n            ${html.slice(endIdx)}`
}

/** @param {string} html */
export const extractLatestBlock = (html) => {
  const startIdx = html.indexOf(LATEST_START)
  const endIdx = html.indexOf(LATEST_END)
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) return ''
  return html.slice(startIdx + LATEST_START.length, endIdx).trim()
}
