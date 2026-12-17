/* Homepage enhancements. All content is already in the HTML (scripts/build-home.js);
   this adds the hero choreography, scroll-spy, timeline progress and the
   project modal. */
import { initSite, initReveal, onThemeChange, prefersReducedMotion } from './site.js'
import { PORTFOLIO } from './data/portfolio.js'
import { initHeroThreeBackground } from './three-bg.js'
import { skillIconUrl, monogramIconUrl, isThemeDependent, tagHref, SKILL_ICONS, tagKey } from './lib/skill-icons.js'

const LANG = document.documentElement.lang?.toLowerCase().startsWith('el') ? 'el' : 'en'

const TEXT = {
  en: {
    types: { saas: 'Internal platform · Mitsis Group', websites: 'Client website', opensource: 'Open source', research: 'Research' },
    live: 'Live site',
    repo: 'Source code',
    publication: 'Publication',
    demo: (title) => `${title} demo video`,
    preview: (title) => `${title} preview`,
  },
  el: {
    types: { saas: 'Εσωτερική πλατφόρμα · Mitsis Group', websites: 'Ιστοσελίδα πελάτη', opensource: 'Ανοιχτός κώδικας', research: 'Έρευνα' },
    live: 'Ιστοσελίδα',
    repo: 'Πηγαίος κώδικας',
    publication: 'Δημοσίευση',
    demo: (title) => `Βίντεο επίδειξης του ${title}`,
    preview: (title) => `Προεπισκόπηση του ${title}`,
  },
}[LANG]

const el = (tag, attrs = {}, children = []) => {
  const node = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue
    if (k === 'class') node.className = v
    else if (k === 'text') node.textContent = String(v)
    else if (k === 'html') node.innerHTML = v
    else node.setAttribute(k, v === true ? '' : String(v))
  }
  children.filter(Boolean).forEach((c) => node.append(c))
  return node
}

const EXTERNAL_ICON =
  '<svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 3.5h7v7M12.5 3.5 4 12"/></svg>'

/* ---------- hero ---------- */

const initHero = () => {
  const hero = document.querySelector('.hero')
  if (!hero) return
  // Two frames so the initial (hidden) state is painted before transitioning.
  window.requestAnimationFrame(() => window.requestAnimationFrame(() => hero.classList.add('is-in')))
}

/* ---------- scroll-spy + sliding indicator ---------- */

const initScrollSpy = () => {
  const links = Array.from(document.querySelectorAll('.nav-link[data-spy]'))
  const indicator = document.querySelector('.nav-indicator')
  if (!links.length) return

  const sections = links.map((a) => document.getElementById(a.dataset.spy)).filter(Boolean)
  let current = null

  const moveIndicator = (link) => {
    if (!indicator) return
    if (!link || !link.offsetParent) {
      indicator.dataset.visible = 'false'
      return
    }
    const nav = indicator.parentElement.getBoundingClientRect()
    const box = link.getBoundingClientRect()
    const inset = 12
    indicator.style.setProperty('--x', `${box.left - nav.left + inset}px`)
    indicator.style.setProperty('--w', `${Math.max(box.width - inset * 2, 0)}px`)
    indicator.dataset.visible = 'true'
  }

  const setCurrent = (id) => {
    if (id === current) return
    current = id
    links.forEach((a) => {
      if (a.dataset.spy === id) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    })
    moveIndicator(links.find((a) => a.dataset.spy === id) || null)
  }

  /* The active section is the last one whose top has passed 40% of the
     viewport, which keeps short sections selectable. */
  let ticking = false
  const update = () => {
    ticking = false
    const line = window.innerHeight * 0.4
    let active = null
    for (const s of sections) {
      const r = s.getBoundingClientRect()
      if (r.top <= line && r.bottom > line * 0.25) active = s.id
    }
    setCurrent(active)
  }
  const schedule = () => {
    if (ticking) return
    ticking = true
    window.requestAnimationFrame(update)
  }

  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', () => {
    moveIndicator(links.find((a) => a.dataset.spy === current) || null)
    schedule()
  })
  document.fonts?.ready?.then(() => moveIndicator(links.find((a) => a.dataset.spy === current) || null))
  update()
}

/* ---------- experience timeline ---------- */

const initTimeline = () => {
  const timeline = document.querySelector('.xp-timeline')
  if (!timeline) return
  const items = Array.from(timeline.querySelectorAll('.xp-role'))

  if (prefersReducedMotion()) {
    timeline.style.setProperty('--progress', '1')
    items.forEach((i) => i.setAttribute('data-reached', ''))
    return
  }

  let ticking = false
  const update = () => {
    ticking = false
    const r = timeline.getBoundingClientRect()
    const line = window.innerHeight * 0.6
    const progress = Math.min(Math.max((line - r.top) / r.height, 0), 1)
    timeline.style.setProperty('--progress', progress.toFixed(4))
    items.forEach((item) => {
      if (item.getBoundingClientRect().top + 10 <= line) item.setAttribute('data-reached', '')
      else item.removeAttribute('data-reached')
    })
  }
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    },
    { passive: true },
  )
  window.addEventListener('resize', update)
  update()
}

/* ---------- skill icons ---------- */

const attachIconFallback = (img, tag) => {
  img.addEventListener('error', () => (img.src = monogramIconUrl(tag, document.documentElement.classList.contains('dark'))), {
    once: true,
  })
}

const initSkillIcons = () => {
  const imgs = Array.from(document.querySelectorAll('img[data-skill-icon]'))
  const refresh = (dark) => {
    imgs.forEach((img) => {
      const tag = img.dataset.skillIcon
      if (!isThemeDependent(tag)) return
      img.src = skillIconUrl(tag, dark)
      attachIconFallback(img, tag)
    })
  }
  imgs.forEach((img) => attachIconFallback(img, img.dataset.skillIcon))
  if (document.documentElement.classList.contains('dark')) refresh(true)
  onThemeChange(refresh)
}

/* ---------- project modal ---------- */

const GITHUB_ICON =
  '<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.18c0 .31.21.68.8.56A11.53 11.53 0 0 0 23.5 12.02C23.5 5.74 18.27.5 12 .5Z"/></svg>'

const linkFor = (href, label, kind) =>
  el('a', {
    class: kind === 'live' ? 'chip-live' : 'chip-ghost',
    href,
    target: '_blank',
    rel: 'noopener',
    html: `${kind === 'repo' ? GITHUB_ICON : EXTERNAL_ICON}<span>${label}</span>`,
  })

const fillModal = (key) => {
  const project = PORTFOLIO.projects[key]
  if (!project) return false
  const t = project[LANG] || project.en
  const $ = (id) => document.getElementById(id)

  $('modal-type').textContent = TEXT.types[project.type] || ''
  $('modal-title').textContent = t.title
  $('modal-description').textContent = t.description || t.summary

  const media = $('modal-media')
  media.replaceChildren()
  media.hidden = true
  if (project.video) {
    media.append(
      el('div', { class: 'aspect-video bg-black' }, [
        el('video', {
          class: 'h-full w-full object-contain',
          src: project.video,
          poster: project.image,
          controls: true,
          playsinline: true,
          preload: 'none',
          width: 1600,
          height: 900,
          'aria-label': TEXT.demo(t.title),
        }),
      ]),
    )
    media.hidden = false
  } else if (project.image) {
    const img = el('img', {
      class: 'h-full w-full object-cover object-top',
      src: project.image,
      alt: TEXT.preview(t.title),
      width: 1200,
      height: 750,
      decoding: 'async',
    })
    img.addEventListener('error', () => (media.hidden = true), { once: true })
    media.append(el('div', { class: 'aspect-[2/1]' }, [img]))
    media.hidden = false
  }

  const links = $('modal-links')
  links.replaceChildren(
    ...[
      project.url && linkFor(project.url, TEXT.live, 'live'),
      project.repo && project.repoPublic && linkFor(project.repo, TEXT.repo, 'repo'),
      project.publicationUrl && linkFor(project.publicationUrl, TEXT.publication, 'doc'),
    ].filter(Boolean),
  )
  links.hidden = links.childElementCount === 0

  const details = t.details || []
  $('modal-details').replaceChildren(
    ...details.map((d) =>
      el('li', { class: 'flex items-start gap-2' }, [
        el('span', { class: 'mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-500 dark:bg-navy-400', 'aria-hidden': 'true' }),
        el('span', { text: d }),
      ]),
    ),
  )
  $('modal-details-wrap').hidden = details.length === 0

  const tags = t.tags || []
  $('modal-tags').replaceChildren(
    ...tags.map((tag) => {
      const href = tagHref(tag)
      const known = SKILL_ICONS[tagKey(tag)]
      const icon = known
        ? el('img', { src: skillIconUrl(tag, document.documentElement.classList.contains('dark')), alt: '', width: 14, height: 14 })
        : null
      const label = href ? el('a', { href, target: '_blank', rel: 'noopener', class: 'underline underline-offset-2', text: tag }) : tag
      return el('li', { class: 'tech-badge' }, [icon, label])
    }),
  )
  $('modal-tags-wrap').hidden = tags.length === 0
  return true
}

const initModal = () => {
  const modal = document.getElementById('project-modal')
  if (!modal || typeof modal.showModal !== 'function') return
  let opener = null

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.card-open[data-project]')
    if (!btn) return
    if (!fillModal(btn.dataset.project)) return
    opener = btn
    document.documentElement.classList.add('modal-open')
    modal.showModal()
    modal.scrollTop = 0
  })

  // Click on the backdrop (the dialog box itself, outside its content) closes it.
  modal.addEventListener('click', (e) => {
    if (e.target !== modal) return
    const r = modal.getBoundingClientRect()
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
    if (!inside) modal.close()
  })

  modal.addEventListener('close', () => {
    document.documentElement.classList.remove('modal-open')
    modal.querySelectorAll('video').forEach((v) => v.pause())
    opener?.focus({ preventScroll: true })
  })
}

/* ---------- cursor spotlight on cards ---------- */

/* A soft light follows the pointer inside cards marked .spotlight (fine
   pointers only; touch devices keep the plain hover). */
const initSpotlight = () => {
  if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  document.addEventListener(
    'pointermove',
    (e) => {
      const card = e.target.closest?.('.spotlight')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    },
    { passive: true },
  )
}

/* ---------- boot ---------- */

initSite()
initHero()
initReveal()
initScrollSpy()
initTimeline()
initSkillIcons()
initModal()
initSpotlight()
initHeroThreeBackground('hero-canvas')
