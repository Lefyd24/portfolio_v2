# Lefteris Fthenos, portfolio

Bilingual (EN / EL) static portfolio and feed, deployed on Cloudflare Pages.
Plain HTML, Tailwind CSS and a little vanilla JS. Every page is rendered to
static HTML at build time, so search engines and AI assistants read the full
content without running JavaScript.

## Editing content

| What | Where |
| --- | --- |
| Projects, roles, skills (both languages) | `js/data/portfolio.js` |
| Homepage copy, meta title/description | `scripts/lib/home-content.js` |
| Header / navigation (all pages) | `scripts/lib/site-header.js` |
| Feed posts | `content/feed/{en,el}/*.md` |

`index.html`, `el/index.html`, `llms.txt`, `sitemap.xml`, the RSS feeds and
everything under `feed/` are generated. Do not edit them by hand; run the build.

## Commands

```bash
npm install
npm run build      # home pages + feed + CSS
npm run dev        # build, then serve on http://localhost:3000
npm run watch:css  # rebuild CSS while editing styles
```

`build` runs `build:home` (homepages + llms.txt), then `build:feed` (articles,
tags, RSS, sitemap, and the "latest article" link on the homepages), then
`build:css`.

## Structure

```
scripts/build-home.js        homepage renderer (EN + EL) and llms.txt
scripts/build-feed.js        feed renderer, RSS, sitemap
scripts/lib/                 shared header, copy, generators
js/site.js                   theme, header, mobile menu, scroll reveal (all pages)
js/main.js                   homepage: hero motion, scroll-spy, timeline, project modal
js/feed-page.js              feed pages
js/lib/skill-icons.js        tech logos (shared by build and browser)
src/input.css                Tailwind source and component styles
templates/article-shell.html feed page shell
```

## Deployment

Cloudflare Pages, build command `npm install && npm run build`, output
directory `.` (see `wrangler.toml`). Manual deploy: `npm run deploy`.
