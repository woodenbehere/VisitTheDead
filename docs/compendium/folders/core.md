---
title: Core
summary: Setup and saved data, dates, the photo store, loved ones and visits, the icons, the season, and render().
---
The foundations everything else stands on. The chapters [[saved-data|The saved data and the photo store]], [[days-and-dates|Days and dates]] and [[drawing-the-screen|Drawing the screen]] explain the ideas.

| File | What it holds |
|---|---|
| [[core/0100-settings-and-saved-data.js]] | The version, the PIN setting, the storage keys, tiny helpers (`$`, `esc`), the list of relationships, and loading `state` |
| [[core/0110-dates-and-saving.js]] | Day keys like `2026-12-24`, date formats, Easter, "3 weeks ago", and [[save]] |
| [[core/0120-photo-store.js]] | [[PH]], the photo store in the phone's database, and what happens when a photo is missing |
| [[core/0130-loved-ones-and-visits.js]] | Looking up loved ones and visits, adding and removing a visit, and [[stats]] |
| [[core/0140-icons.js]] | Every prayer icon (candle, lily, lyre, dove, headstone, …) as SVG text |
| [[core/0150-season-and-indulgence.js]] | All Souls' Day, the Holy Souls octave and the November indulgence note |
| [[core/0850-render-and-modes.js]] | The Loved Ones / Map switch and [[render]]. It's numbered late because it calls draw functions from the home, calendar, map and achievements files |
