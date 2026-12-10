# Golden Guild snapshot (static site)

Plain HTML, CSS and JavaScript. No build step.

- `/` : current snapshot page (content in `assets/data/report.js`, renderer in `assets/js/app.js`, styles in `assets/css/styles.css`).
- `/preview/` : flagship redesign preview, pending owner approval. Files: `preview/index.html`, `preview/assets/css/flagship.css`, `preview/assets/js/flagship.js`. It reads the same content file (`assets/data/report.js`) and narration video as the root page.

Not for indexing: every page carries `noindex, nofollow` and `robots.txt` disallows all crawlers.

Also: `/intro/` (splash, 58-second narration video, then the market map) and `/map/` (3D top-100 market map with roadmap). Shared design tokens and the unified intro live in `assets/css/gg-tokens.css` and `assets/css/gg-intro.css`. The approved hockey logo is `assets/brand/GGHL-hockey-logo-FINAL-approved-2026-12-10.jpg` (unaltered); the three original concepts sit beside it for the logo study. The basketball logo is pending approval and has no image yet.
