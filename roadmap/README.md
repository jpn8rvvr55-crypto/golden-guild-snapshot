# Roadmap data

The roadmap on `/map/` is drawn entirely from `roadmap.json` at page load. To add, reorder or retire an item you edit this one file and push. Nothing else needs rebuilding, and git history is the version history.

## Shape

- `version`, `updated`: bump when you change the file (`updated` is a date, `YYYY-MM-DD`).
- `changelog`: newest last; add a line per change (`version`, `date`, `change`).
- `stages`: the six stages, in `order`. Each has `id`, `order`, `title`, `tagline`, `sources`, and an optional `progression` strip.
- `items`: one entry per talking point. Fields: `id` (unique), `stage` (a stage `id`), `order`, `title`, `showTitle`, `summary`, `sources`, `status`.

## Insert an item

Add an object to `items`:

```json
{ "id": "operations-06", "stage": "operations", "order": 55, "title": "Short label", "showTitle": false,
  "summary": "The talking point, written for a prospect.", "sources": ["Name of the existing material it comes from"],
  "status": "proposed" }
```

Then add a changelog line, bump `version` and `updated`, and push. Use only content that exists in Golden Guild materials, and leave out figures that are not in the approved base model.

## Reorder

Items sort by `order` inside their stage. Orders are spaced by 10 (10, 20, 30...) so you can slot a new one in between with a value like 25. Stages sort by their own `order`.

## Status

- `live`: shown, no tag.
- `approved`: shown, no tag (approved but not yet live).
- `proposed`: shown with a subtle Proposed tag.
- `retired`: hidden (keeps the history in the file).

## Retire an item

Set its `status` to `"retired"` and add a changelog line. Do not delete it; git keeps history either way, but retiring keeps the item id from being reused.

## Notes

- `showTitle: true` shows the title as a bold lead-in on the talking point; leave it `false` to show the summary only.
- The page reads the file with `fetch`, so open the site over http (GitHub Pages or `python3 -m http.server`), not by double-clicking the file.
- Public site: keep copy free of the banned words and keep the owner's name and any personal content out.
