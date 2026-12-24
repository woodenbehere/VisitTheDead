# Visit the Dead

Pray for the faithful departed and keep faith with their graves: pin the exact grave of each loved one on a map, walk straight to the stone with a live arrow, pray the prayers for the dead (English or Latin, with readings from the Douay-Rheims or the World English Bible), and keep a calendar of visits with photos and a note for each. Everything stays on the phone. It works offline, installs to the home screen, and can be locked with a PIN.

Use it: https://woodenbehere.github.io/VisitTheDead/

Read the code: https://woodenbehere.github.io/VisitTheDead/compendium/ (the Code Compendium: every file explained, with chapters, live examples and screenshots)

Jacoby / Parden Web Apps 2026

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/data/                 the words: prayers for the dead (English and Latin), readings, the De Profundis
  js/core/                 setup, saved data, dates, photo storage, loved ones and visits, icons, render()
  js/home/                 the Loved Ones home screen: today card, loved ones list, stats
  js/calendar/             the visit calendar, its day pop-up, Mark a visit
  js/visits/               editing a visit (date, people, photos, note) and the photo viewer
  js/map/                  maps (Leaflet), pins, Navigate, distance, typed coordinates, the Map view
  js/graves/               a loved one's page, sharing a grave by link, add/edit and pin, walk to the grave
  js/achievements/         achievements and medals
  js/prayers/              the prayers sheet: sections, icon rows, next-prayer box, candles, resume, swipe, controller
  js/ui/                   confirm box, reflections, overlays, toast, theme
  js/sharing/              sharing loved ones with family as a file, and adding them from one
  js/app/                  backup and restore, install, PIN lock, start-up
  types/app.d.ts           the shape of the saved data, for autocomplete
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every function, with links (generated)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a function in `graves/` can call one in `map/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, standalone copies, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/build.mjs --copies` | Also write `dist/VisitTheDead.html` (asks for a PIN) and `-blank.html` (no PIN until set): standalone, open from phone files |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark with made-up sample graves and walk through it |

The smoke test's sample graves are invented (names like "Rose Example", cemeteries like "Sample Memorial Gardens", a spot out at sea, drawn headstone pictures). Never put real people, places or photos in it. A sandbox that can't reach cdnjs can point `LEAFLET_JS`, `LEAFLET_CSS` and `TILE_PNG` at local copies.

### Releasing a change

1. Edit `src/`.
2. `node tools/version.mjs` (bumps `sw.js` and rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`, and look at the screenshots in `smoke-out/`.
4. Add a line to `CHANGELOG.md`, commit and push. GitHub runs the same checks on every push.

### Where to change things

- **Prayer wording:** `src/js/data/0010-prayer-texts-english.js` and `0020-prayer-texts-latin.js` (the Latin of the St. Gertrude prayer and the singular parent prayers was written for this app and should be reviewed by someone who knows Latin).
- **Readings and the De Profundis:** `src/js/data/0030-scripture.js` (from public-domain Bibles; don't type verses from memory).
- **Which prayers are in each section:** `seqFor` in `src/js/prayers/0900-sections-and-progress.js`.
- **Achievements:** `src/js/achievements/0800-achievement-list.js` (and when each is earned, `0810-earned-dates.js`).
- **Map layers:** `TILES` in `src/js/map/0600-leaflet-maps-and-distance.js`.
- **The November indulgence note:** `INDUL_TEXT` in `src/js/core/0150-season-and-indulgence.js`.
- **Colours** (light and dark): the top of `src/css/0010-layout-and-colours.css`.
