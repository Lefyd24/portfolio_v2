import { initSite, initReveal } from './site.js'

const initShareCopyLink = () => {
  document.querySelectorAll('.share-copy-link').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const url = btn.getAttribute('data-copy-share-url')
      const done = btn.getAttribute('data-copy-done') || 'Copied'
      if (!url) return
      const prevLabel = btn.getAttribute('aria-label') || ''
      const prevTitle = btn.getAttribute('title') || ''
      try {
        await navigator.clipboard.writeText(url)
        btn.setAttribute('aria-label', done)
        if (prevTitle) btn.setAttribute('title', done)
        setTimeout(() => {
          if (prevLabel) btn.setAttribute('aria-label', prevLabel)
          if (prevTitle) btn.setAttribute('title', prevTitle)
        }, 2000)
      } catch {
        /* clipboard blocked: the link stays visible in the address bar */
      }
    })
  })
}

initSite()
initReveal('.article-reveal')
initShareCopyLink()
