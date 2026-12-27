---
title: The photo store
summary: Headstone and visit photos kept in small pieces inside IndexedDB; what's shown when one is missing; moving old photos over; shrinking new ones.
shots: 390-light-9-edit-visit
---
Photos are too big for `localStorage` (a few megabytes in all), so they live in the browser's database, **IndexedDB**, in a store called `p` inside `visitdead-photos`. The chapter [[saved-data|The saved data]] explains the two stores side by side, and why v15 and v20 changed how photos are kept.

Keys: `h:<loved one's id>` for a headstone photo, `v:<id>` for a photo kept with a visit.

@@ ^
**`PH`** is the photo store, a small object with one method per job:

- **`open()`** opens the database once and remembers the promise, so every later call reuses it. On a phone that has never had it, `onupgradeneeded` creates the store.
- **`tx(mode, fn)`** runs one request in a transaction and resolves with its result when the transaction completes (not just when the request succeeds), so a write has really landed before the caller carries on.

@@ PH / async put(
**Why pieces.** Chromium browsers (Chrome, Brave, Edge, Samsung Internet) keep any single database entry bigger than about 64 KB as a loose file beside the database, not inside it, whatever kind of value it is. A photo is 150–400 KB, so every photo was a loose file, and loose files are what went missing (after a browser update, or a clean-up), leaving the database pointing at nothing. v15 stored the bytes instead of a `Blob`, but that didn't avoid it: the bytes were still one big entry. Since v20 each photo is cut into pieces of **`PIECE`** (32 KB), small enough to be kept inside the database itself.

- **`put(k, blob)`** stores the pieces under `k#0`, `k#1`… and a small entry `{ t: type, n: pieces, size }` under `k`, all in one transaction, so a photo is saved whole or not at all. If the photo replaces a longer one, the extra old pieces are deleted. It also forgets any cached picture address for that key.
- **`raw(k)`** reads exactly what's stored under the key.
- **`get(k)`** returns a `Blob` ready to show. It reads every piece in one transaction and checks they're all there and add up to `size`; a missing or short piece throws, and the caller treats the photo as missing rather than showing a broken one. A photo in an older form (a `Blob` from v14, or one entry of bytes from v15–v19) is read and stored again in pieces on the spot; if its loose file is already gone, reading throws.

@@ PH / del(
- **`del(k)`** deletes a photo and all its pieces. **`keys()`** lists the photos (for backups), leaving out the pieces' own keys. **`has(k)`** says whether a photo can be read whole. **`clear()`** empties the store (Clear history, restoring a backup).
- **`url(k)`** gives an address an `<img>` can show (`blob:…`), made once per photo and cached in `urls`. It returns an empty string when the photo can't be read.

@@ photoMissing
**`photoMissing(im)`**: what to show instead of a broken image, depending on where the picture was:

| Where | Shown instead |
|---|---|
| A thumbnail in **Your Loved Ones** | The headstone icon |
| The big headstone photo on a loved one's page | A note: the photo is missing; **Bring back missing photos** can restore it from a backup, or Edit, then Change photo, adds it again |
| A tile in a visit's photos | A dashed tile that says **Photo missing** |
| Anywhere else | Nothing |

@@ hydrate
**`hydrate(root)`** fills in pictures after a screen is drawn. Screens are built as HTML text with `<img data-ph="key">`; this finds those images and gives each its address. A picture that can't be found, or fails to load (`onerror`), goes to [[photoMissing]].

@@ migratePhotos
**`migratePhotos()`** runs a moment after the app starts ([[app/1330-start-up.js]]). It goes through every stored photo; any in an older form is read, which stores it again in pieces through [[PH]]'s `get` (and lets the browser remove its loose file), and any that can't be read is counted. If more are missing than last time, a toast says how many and points to **Bring back missing photos** ([[app/1305-bring-back-photos.js]]). The count is remembered so the message doesn't repeat on every start.

@@ shrink
**`shrink(file, max, q)`**: a new photo is drawn onto a canvas no larger than `max` pixels on its long side (1600 for visit photos, 1400 for headstones) and saved as a JPEG at quality 0.82. A 12-megapixel phone photo of several megabytes becomes a few hundred kilobytes, which keeps the store, and backups, a sensible size. Modern browsers apply the photo's rotation (EXIF) when drawing it, so portrait photos stay upright.
