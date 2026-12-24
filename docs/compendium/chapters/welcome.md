---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-2-home-sample
---
This compendium is a companion to **Visit the Dead**. It holds every line of the app's code and explains what it does, from the pin on a grandmother's headstone to the last Sign of the Cross in the prayers for the dead.

It's built from the app's own source files each time the app is released, so the code you read here is the code running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it's been re-read.

Every name, cemetery and photo in the screenshots and examples is made up: Rose Example, Joseph Sample, Sample Memorial Gardens. The sample graves are out in the Gulf of Mexico, where there is no cemetery.

!shot 390-light-2-home-sample | The home page with four made-up loved ones

## How the book is organised

The book follows the app, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out and built, and a short primer on the JavaScript it uses. |
| 🧱 **Foundations** | The saved data and photos, how a "day" is counted, and how the screen is drawn. |
| 📍 **The map and pinned graves** | Leaflet maps, pinning the exact grave, typed coordinates, Navigate, and walking to the stone with an arrow. |
| 🕯 **The prayers for the dead** | The prayers in English and Latin, the four sections, the candles, picking up where you left off, swiping and the game controller. |
| 📅 **Visits, calendar and photos** | Marking and editing visits, the calendar, photos of each visit, and the 28 achievements. |
| 🔒 **Around the app** | Sharing loved ones with family, backups, the PIN lock, installing and working offline. |
| 🎨 **The look** | The colours in light and dark, the layout, and every stylesheet. |

Each part opens with **concept chapters**, then its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (on top, on a phone) and the explanation beside it. Each block of explanation covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `distM` anywhere to see where it's defined and who uses it. The ☰ button above the code lists the file's functions.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number or a word, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release. **Below `Try it`** is a little code that uses it and shows the result. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists them all.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or your saved visits, and is stopped after a few seconds.
- **Things to try** under each example suggests edits worth making.

Here's one to start with: two of the icons drawn for the prayers, the candle (Eternal Rest) and the headstone (For all the faithful departed).

```try
id: first-edit
title: Your first edit: the candle and the headstone
kind: art
show: CANDLE, GRAVE_ICON
pull: icoSvg
ideas: Make the candle shorter: change `height="26"` to `height="18"` | Make the flame bigger: change `-25` to `-30` (twice) in CANDLE | Make the headstone's cross wider: change `h6` and `h-6` to `h8` and `h-8`
---
svg(`<svg viewBox="-30 -30 60 60" width="80">${CANDLE}</svg>`, { caption: 'Eternal Rest' });
svg(`<svg viewBox="-30 -30 60 60" width="80">${GRAVE_ICON}</svg>`, { caption: 'For all the faithful departed' });
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which need review.
- **Optimizations & corrections** lists problems and ideas found while writing this book.
