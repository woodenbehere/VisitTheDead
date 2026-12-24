---
title: How the code is laid out
summary: One page built from 52 small script files and 33 stylesheets that run as one, and why it's done that way.
---
The app is one web page, `index.html`, with everything inside it: the markup, the styles and the script. That is what GitHub Pages serves and what your phone saves for offline use. But nobody edits `index.html` directly. It is **built** from the files in `src/`.

## The source folders

| Folder | What's in it |
|---|---|
| `src/index.template.html` | The page: the head, and the markup for the cards, the prayers sheet, the PIN screen and the pop-ups. |
| `src/css/` | The styles, one file per part of the page, joined in number order. |
| `src/js/data/` | The words: the prayers in English and Latin, and the Bible readings. |
| `src/js/core/` | Settings and saved data, dates, the photo store, loved ones and visits, icons, the season, and `render()`. |
| `src/js/home/` | The Loved ones view: the Today card, the list of loved ones, the stats. |
| `src/js/calendar/` | The calendar and **Mark a visit**. |
| `src/js/ui/` | Shared pieces: the confirm box, reflections, pop-ups, toasts, falling light, the theme. |
| `src/js/visits/` | Editing a visit, its photos, and the photo viewer. |
| `src/js/map/` | Leaflet maps, distance and direction, typed coordinates, GPS, and the Map view. |
| `src/js/graves/` | A loved one's page, sharing one grave, add and edit, pinning, and walking to the grave. |
| `src/js/achievements/` | The 28 achievements and their medals. |
| `src/js/prayers/` | The prayers sheet: sections, words, icons, candles, resuming, swiping and the game controller. |
| `src/js/sharing/` | Sharing loved ones with family, and adding them from a family file. |
| `src/js/app/` | Backup, installing, the PIN lock, and start-up. |

## One script in many files

Every script file is named `NNNN-name.js`. The build joins them **in order of that number, across all folders**, into one script. So `data/0010-prayer-texts-english.js` runs first, `core/0100-settings-and-saved-data.js` soon after, and `app/1330-start-up.js` last.

Because they become one script, they share **one scope**: a function defined in `core/` can be called from `prayers/` with no `import`. The code map and this book list where every name is defined, and VS Code's "Go to definition" finds them too.

Order still matters for code that **runs at once** when the page loads, rather than inside a function. For example, `prayers/0900-sections-and-progress.js` reads today's progress from storage as soon as it runs, and `app/1330-start-up.js` draws the screen and shows the PIN screen. Start-up is numbered last so that everything it calls already exists. Functions are different: a function can call another defined in a later file, because by the time anyone taps a button, every file has run.

Numbers go up in tens, so a new file can slot in between two others without renumbering anything.

## Data apart from code

The prayer texts and Bible readings live in `src/js/data/`, away from the code that uses them. To change the wording of a prayer, open [[data/0010-prayer-texts-english.js]] (or the Latin, [[data/0020-prayer-texts-latin.js]]) and change the text. Nothing else needs to know.

## Generated files

- `index.html` is built from `src/` (see [[build-and-tools|The build and the tools]]).
- `CODEMAP.md` lists every file and every function with links to their lines.
- `tools/globals.json` lists every top-level name, so the linter knows they're defined.
- `compendium/data/` is this book's contents.

All of them are rebuilt by the tools; editing them by hand would only be overwritten.

The app was one `index.html` until v17, when it was split into these files. The built page was proved identical to the old one, apart from the version number.
