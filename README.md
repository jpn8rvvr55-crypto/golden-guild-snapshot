# Golden Guild snapshot (static site)

Plain HTML, CSS and JavaScript. No build step.

- `/` : current snapshot page (content in `assets/data/report.js`, renderer in `assets/js/app.js`, styles in `assets/css/styles.css`).
- `/preview/` : flagship redesign preview, pending owner approval. Files: `preview/index.html`, `preview/assets/css/flagship.css`, `preview/assets/js/flagship.js`. It reads the same content file (`assets/data/report.js`) and narration video as the root page.

Not for indexing: every page carries `noindex, nofollow` and `robots.txt` disallows all crawlers.

Also: `/intro/` (splash, 58-second narration video, then the market map) and `/map/` (3D top-100 market map with roadmap). Shared design tokens and the unified intro live in `assets/css/gg-tokens.css` and `assets/css/gg-intro.css`. The approved hockey logo is `assets/brand/GGHL-hockey-logo-FINAL-approved-2026-12-10.jpg` (unaltered); the three original concepts sit beside it for the logo study. The final approved basketball logo (Logo 2, B7; owner approval Thu Dec 10, 2026, 5:14 PM CT) is `assets/brand/GGBL-basketball-logo-FINAL-approved-2026-12-10.jpg`, a web copy of the master `/workspace/brand/gghl-logos/FINAL/basketball/GGBL-basketball-logo-FINAL-approved-2026-12-10.png`. It sits beside the hockey logo on the `/intro/` splash as a matched set and replaces the pending basketball slot in the `/map/` logo study.

**Intro video A/B test (Dec 10, 2026).** `/intro/` serves one of two "Built to Move Up" narration cuts per visitor, 50/50, remembered in localStorage: `cartoon` (Sunday-funnies style, `media/btmu-narrated-cartoon.mp4`) and `realistic` (premium cinematic, `media/btmu-narrated-realistic.mp4`); same narration and captions. Settings live in `intro/config.js` under `abTest` (`enabled: false` returns to the single fallback video). Test with `?variant=cartoon` or `?variant=realistic` (never counted). Anonymous per-page-load counts (views, finished at 95%+, tapped Skip, reached the map) go to the free Abacus counter, namespace `goldenguild-intro-ab1`; results are at `/ab-results/` (not linked from the site). No cookies, no personal data; counts fail silently if the service is down.
