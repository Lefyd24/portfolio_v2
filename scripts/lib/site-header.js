/* One header for every page (home + feed). Behaviour lives in js/site.js.
   On the homepage the section links are in-page anchors (and drive the
   scroll-spy indicator); elsewhere they point back to the homepage. */

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export const HEADER_LABELS = {
  en: {
    home: 'Lefteris Fthenos, home',
    name: 'Lefteris Fthenos',
    navLabel: 'Primary',
    mobileNavLabel: 'Site menu',
    about: 'About',
    work: 'Work',
    experience: 'Experience',
    skills: 'Skills',
    feed: 'Feed',
    contact: 'Contact',
    langShort: 'ΕΛ',
    langName: 'Ελληνικά',
    langSwitch: 'Διαβάστε στα ελληνικά',
    langCode: 'el',
    theme: 'Switch between light and dark theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  el: {
    home: 'Λευτέρης Φθενός, αρχική',
    name: 'Λευτέρης Φθενός',
    navLabel: 'Κύρια πλοήγηση',
    mobileNavLabel: 'Μενού',
    about: 'Σχετικά',
    work: 'Έργα',
    experience: 'Εμπειρία',
    skills: 'Δεξιότητες',
    feed: 'Ροή',
    contact: 'Επικοινωνία',
    langShort: 'EN',
    langName: 'English',
    langSwitch: 'Read in English',
    langCode: 'en',
    theme: 'Εναλλαγή φωτεινού και σκοτεινού θέματος',
    openMenu: 'Άνοιγμα μενού',
    closeMenu: 'Κλείσιμο μενού',
  },
}

const ICON = {
  sun: '<svg class="h-[18px] w-[18px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',
  moon: '<svg class="hidden h-[18px] w-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/></svg>',
  menu: '<svg class="menu-icon-open h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>',
  close: '<svg class="menu-icon-close h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
}

/**
 * @param {{
 *   locale: 'en'|'el'
 *   onHome?: boolean          section links become in-page anchors
 *   active?: 'feed'|null      marks the current top-level page
 *   switchUrl?: string        URL of the same page in the other language
 * }} p
 */
export const buildSiteHeader = ({ locale, onHome = false, active = null, switchUrl, maxWidth = 'max-w-6xl' }) => {
  const L = HEADER_LABELS[locale]
  const prefix = locale === 'el' ? '/el' : ''
  const homeUrl = `${prefix}/`
  const anchor = (id) => (onHome ? `#${id}` : `${homeUrl}#${id}`)
  const otherUrl = switchUrl || (locale === 'en' ? '/el/' : '/')

  const sections = [
    ['about', L.about],
    ['work', L.work],
    ['experience', L.experience],
    ['skills', L.skills],
  ]

  const feedCurrent = active === 'feed' ? ' aria-current="page"' : ''

  const desktopLinks = [
    ...sections.map(
      ([id, label]) => `<li><a class="nav-link" href="${anchor(id)}" data-spy="${id}">${esc(label)}</a></li>`,
    ),
    `<li><a class="nav-link" href="${prefix}/feed/"${feedCurrent}>${esc(L.feed)}</a></li>`,
  ].join('')

  const mobileLinks = [
    ...sections.map(([id, label]) => `<li><a class="mobile-link" href="${anchor(id)}">${esc(label)}</a></li>`),
    `<li><a class="mobile-link" href="${prefix}/feed/"${feedCurrent}>${esc(L.feed)}</a></li>`,
    `<li><a class="mobile-link" href="${anchor('contact')}">${esc(L.contact)}</a></li>`,
  ].join('')

  return `<header id="site-header" class="site-header" data-scrolled="false">
      <div class="mx-auto flex h-16 w-full ${maxWidth} items-center justify-between gap-4 px-4 md:px-6">
        <a href="${onHome ? '#top' : homeUrl}" class="brand" aria-label="${esc(L.home)}">
          <span class="text-[15px] font-semibold tracking-tight">${esc(L.name)}</span>
        </a>
        <nav class="relative hidden md:block" aria-label="${esc(L.navLabel)}">
          <ul class="flex items-center gap-1">${desktopLinks}</ul>
          <span class="nav-indicator" aria-hidden="true"></span>
        </nav>
        <div class="flex items-center gap-1">
          <a class="btn-contact hidden md:inline-flex" href="${anchor('contact')}">${esc(L.contact)}</a>
          <a class="icon-btn text-[13px] font-semibold" href="${otherUrl}" hreflang="${L.langCode}" lang="${L.langCode}" aria-label="${esc(L.langSwitch)}" title="${esc(L.langName)}">${L.langShort}</a>
          <button id="theme-toggle" type="button" class="icon-btn" aria-label="${esc(L.theme)}" title="${esc(L.theme)}">${ICON.sun}${ICON.moon}</button>
          <button id="menu-toggle" type="button" class="icon-btn md:hidden" aria-expanded="false" aria-controls="mobile-menu" data-label-open="${esc(L.openMenu)}" data-label-close="${esc(L.closeMenu)}" aria-label="${esc(L.openMenu)}">${ICON.menu}${ICON.close}</button>
        </div>
      </div>
      <div id="mobile-menu" class="mobile-menu md:hidden">
        <div class="min-h-0 overflow-hidden"><nav class="mx-auto ${maxWidth} px-4 pb-6 pt-2" aria-label="${esc(L.mobileNavLabel)}">
          <ul class="flex flex-col">${mobileLinks}</ul>
        </nav></div>
      </div>
    </header>`
}
