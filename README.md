# Golden Guild snapshot (static site)

Plain HTML, CSS and JavaScript. No build step.

- `/` : current snapshot page (content in `assets/data/report.js`, renderer in `assets/js/app.js`, styles in `assets/css/styles.css`).
- `/preview/` : flagship redesign preview, pending owner approval. Files: `preview/index.html`, `preview/assets/css/flagship.css`, `preview/assets/js/flagship.js`, `preview/assets/img/gg-mark.svg`. It reads the same content file (`assets/data/report.js`) and narration video as the root page.

Not for indexing: every page carries `noindex, nofollow` and `robots.txt` disallows all crawlers.
