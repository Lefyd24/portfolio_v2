/* Behaviour shared by every page: theme toggle, header state, mobile menu,
   one-shot reveal on scroll. Markup comes from scripts/lib/site-header.js. */

export const prefersReducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)

const themeListeners = new Set()
export const onThemeChange = (fn) => themeListeners.add(fn)
export const isDark = () => document.documentElement.classList.contains('dark')

const setTheme = (theme) => {
  const dark = theme === 'dark'
  document.documentElement.classList.toggle('dark', dark)
  try {
    window.localStorage?.setItem('theme', dark ? 'dark' : 'light')
  } catch {
    /* storage blocked: the choice just won't persist */
  }
  themeListeners.forEach((fn) => fn(dark))
}

const initTheme = () => {
  const toggle = document.getElementById('theme-toggle')
  if (!toggle) return
  const sync = () => toggle.setAttribute('aria-pressed', String(isDark()))
  sync()
  /* Circular reveal from the toggle where the browser supports View
     Transitions; an instant switch everywhere else. */
  toggle.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark'
    const apply = () => {
      setTheme(next)
      sync()
    }
    if (!document.startViewTransition || prefersReducedMotion()) return apply()
    const r = toggle.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = document.startViewTransition(apply)
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
      .catch(() => {})
  })
}

const initHeaderState = () => {
  const header = document.getElementById('site-header')
  if (!header) return
  let ticking = false
  const update = () => {
    ticking = false
    header.dataset.scrolled = String(window.scrollY > 8)
  }
  update()
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    },
    { passive: true },
  )
}

const initMobileMenu = () => {
  const header = document.getElementById('site-header')
  const toggle = document.getElementById('menu-toggle')
  const menu = document.getElementById('mobile-menu')
  if (!header || !toggle || !menu) return

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true'

  const open = () => {
    menu.setAttribute('data-open', '')
    header.dataset.menuOpen = 'true'
    toggle.setAttribute('aria-expanded', 'true')
    toggle.setAttribute('aria-label', toggle.dataset.labelClose || 'Close menu')
  }

  const close = ({ restoreFocus = false } = {}) => {
    if (!isOpen()) return
    menu.removeAttribute('data-open')
    header.dataset.menuOpen = 'false'
    toggle.setAttribute('aria-expanded', 'false')
    toggle.setAttribute('aria-label', toggle.dataset.labelOpen || 'Open menu')
    if (restoreFocus) toggle.focus()
  }

  toggle.addEventListener('click', () => (isOpen() ? close() : open()))
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) close()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) close({ restoreFocus: true })
  })
  document.addEventListener('click', (e) => {
    if (isOpen() && !header.contains(e.target)) close()
  })
  window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
    if (e.matches) close()
  })
}

/* Reveal once when an element first enters the viewport. Scrubbing opacity
   with scroll position (the old behaviour) left text half-faded while it was
   being read, so this never reverses. */
export const initReveal = (selector = '[data-reveal]') => {
  const nodes = Array.from(document.querySelectorAll(selector))
  if (!nodes.length) return
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-in', 'is-done'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const node = entry.target
        node.classList.add('is-in')
        io.unobserve(node)
        const done = (e) => {
          if (e.target !== node || e.propertyName !== 'transform') return
          node.classList.add('is-done')
          node.removeEventListener('transitionend', done)
        }
        node.addEventListener('transitionend', done)
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )
  nodes.forEach((n) => io.observe(n))
}

/* Off the homepage there is no scroll-spy: the indicator just marks the
   current top-level page (e.g. Feed). */
const initPageIndicator = () => {
  const indicator = document.querySelector('.nav-indicator')
  const link = document.querySelector('.nav-link[aria-current="page"]')
  if (!indicator || !link) return
  const place = () => {
    if (!link.offsetParent) return
    const nav = indicator.parentElement.getBoundingClientRect()
    const box = link.getBoundingClientRect()
    indicator.style.setProperty('--x', `${box.left - nav.left + 12}px`)
    indicator.style.setProperty('--w', `${Math.max(box.width - 24, 0)}px`)
    indicator.dataset.visible = 'true'
  }
  place()
  document.fonts?.ready?.then(place)
  window.addEventListener('resize', place)
}

export const initSite = () => {
  window.__siteReady = true
  initTheme()
  initHeaderState()
  initMobileMenu()
  initPageIndicator()
}
