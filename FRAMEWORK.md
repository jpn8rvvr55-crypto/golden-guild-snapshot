# Front-end framework: the seven-step sales arc

Base design framework for every Golden Guild front-end team site (owner directive, voice, Dec 10, 2026, 6:49 PM CT). Generic and data-driven: a new site reuses the renderer and the shared files, and changes only its data file.

## The arc

Every page and section maps to one step. Each step has a visual hype beat and ends with a forward cue to the next step.

| # | Step | Theme | Job |
|---|------|-------|-----|
| 1 | Hook | navy | Big visual first impression: logos, headline, film |
| 2 | Connect | navy | Who we are: the brand marks, one tagline |
| 3 | Discover | neutral | The opportunity in data: map, market tracks |
| 4 | Present | navy | The offer: benefits entry tile ("Everything included" link), move-up ladder |
| 5 | Prove | neutral | Evidence: structure, timeline, roadmap, financials |
| 6 | Reassure | neutral | Fees in plain view, checkpoints, footnotes behind a tap |
| 7 | Close | navy | One clear next step, in-page only |

## Data shape (`assets/data/report.js`)

```js
arc: { steps: [
  { id: "hook", n: 1, name: "Hook", theme: "navy", title: "…", cue: "Next: …", parts: ["hero", "film"] },
  …
] }
```

`parts` are template names rendered in order. Available templates:

- `hero`: logos, headline, subtitle pop-up, audience cards
- `film`: poster-first video with beat pop-ups
- `leagues`: the League marks at equal size with a scene poster
- `mapTeaser`: dot map preview linking to the full map
- `benefits`: the entry tile (navy card, gold rim, logos, 6–8 icon chips, CTA). Data: `benefits.chips[]` with `icon`, `label`, `excerpt` and `more` (an in-page anchor)
- Included Franchise Benefits (owner directives, voice, Dec 10, 2026, 8:31 PM CT and 8:44 PM CT): shown under the Organization tree in step 5 Prove, in the spot the Scoreboard coverage block held. Anchor `#included-franchise-benefits`. Group hub (tap to filter, plus All), icon tiles with a one-line label and a status chip, tap pop-ups. Data: `includedBenefits.categories[].tiles[]` with `icon` (icon key or `lg:hockey` / `lg:basketball` / `lg:pair`), `name`, `line`, optional `status` and `src` (source file, not shown). It absorbs the former Scoreboard coverage block: the 10 boards sit in Game-day displays.
- `ladder`: the single-A to double-A progression rungs
- `tabs:<id>,<id>`: a tab set of sections
- `section:<id>`: one section from `sections[]`
- `checkpoints`: gate and status chips
- `footnotes:<id>`: footnotes as numbered tap targets
- `cta`: audience cards. Data: `cta.cards[]` with `label`, `href` (in-page anchors only)

To add a step, add an object to `steps`. To add a template, add a `partX()` function in `assets/js/app.js` and a case in `part()`.

## Pop-up pattern (`assets/js/gg-pop.js`, `assets/css/gg-pop.css`)

One pattern site-wide, touch first:

- **Tap** opens the full pop-up. It is a bottom sheet on phones and an anchored card on tablets and desktops, kept inside the viewport.
- **Long-press** (about 450 ms) shows a one-line excerpt. A mouse hover or keyboard focus shows the same excerpt, but nothing depends on hover.
- **Closing:** the close button is 52 px. Tapping outside the pop-up or pressing Esc closes it, and focus goes back to the trigger. The page scroll is never locked.

The markup is a trigger with `data-pop`, `data-pop-title` and `data-excerpt`. The full text sits next to it in a hidden `.pop-src` element, so it stays in the DOM.

## Motion rules

- Animate only transform and opacity. Use ease-out over 400–900 ms.
- Elements reveal once, when they enter the viewport. Scroll is never hijacked.
- The scroll-linked camera (`data-cam`, `data-push`, `data-pan`) uses passive listeners and a single rAF.
- Video is poster-first, with its size reserved so layout shift stays under 0.05.
- Under `prefers-reduced-motion`, everything shows at once and uses simple fades.

## Touch and layout

- Design for tablet first: iPad at 820×1180 and 1180×820. Phone at 390 px is a single column, and desktop has to work too.
- Every tap target is at least 48×48 px, with at least 8 px between targets.
- No text is smaller than 15 px, and labels are about 18 px.
- The page never scrolls sideways.
- Public pages are visual first: charts, icons, chips and cards. Text appears only as short labels and excerpts, and longer text sits behind a tap.

## Tokens

- Navy: `#001D42`
- Gold: `#CE9C45`
- Light gold: `#F3DC8F`
- Neutral background: `#F4F4F2`
