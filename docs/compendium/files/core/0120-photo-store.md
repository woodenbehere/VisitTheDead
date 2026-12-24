---
title: The photo store
summary: Headstone and visit photos kept as bytes in IndexedDB; what's shown when one is missing; moving old photos over; shrinking new ones.
shots: 390-light-9-edit-visit
---
Photos are too big for `localStorage` (a few megabytes in all), so they live in the browser's database, **IndexedDB**, in a store called `p` inside `visitdead-photos`. The chapter [[saved-data|The saved data]] explains the two stores side by side, and why v15 changed how photos are kept.

Keys: `h:<loved one's id>` for a headstone photo, `v:<id>` for a photo kept with a visit.

@@ ^
**`PH`** is the photo store, a small object with one method per job:

- **`open()`** opens the database once and remembers the promise, so every later call reuses it. On a phone that has never had it, `onupgradeneeded` creates the store.
- **`tx(mode, fn)`** runs one request in a transaction and resolves with its result when the transaction completes (not just when the request succeeds), so a write has really landed before the caller carries on.

@@ PH / async put(
- **`put(k, blob)`** stores a photo as `{ t: type, b: bytes }`. Storing the bytes themselves, as an `ArrayBuffer`, is the v15 fix: a `Blob` put in IndexedDB is kept by Chromium browsers as a separate file, and those files can be lost (after a browser update, for example) while the database still points at them. It also forgets any cached picture address for that key.
- **`raw(k)`** reads exactly what's stored.
- **`get(k)`** returns a `Blob` ready to show. If it finds an old-style `Blob`, it reads its bytes and rewrites it in the new form on the spot. If the old file is gone, reading it throws, and the caller treats the photo as missing.

@@ PH / del(
- **`del`**, **`keys`** and **`clear`** delete one photo, list them all (for backups), or empty the store (Clear history, restoring a backup).
- **`url(k)`** gives an address an `<img>` can show (`blob:…`), made once per photo and cached in `urls`. It returns an empty string when the photo can't be read.

@@ photoMissing
**`photoMissing(im)`**: what to show instead of a broken image, depending on where the picture was:

| Where | Shown instead |
|---|---|
| A thumbnail in **Your Loved Ones** | The headstone icon |
| The big headstone photo on a loved one's page | A note: "The headstone photo is missing from this phone. Tap Edit, then Change photo, to add it again." |
| A tile in a visit's photos | A dashed tile that says **Photo missing** |
| Anywhere else | Nothing |

@@ hydrate
**`hydrate(root)`** fills in pictures after a screen is drawn. Screens are built as HTML text with `<img data-ph="key">`; this finds those images and gives each its address. A picture that can't be found, or fails to load (`onerror`), goes to [[photoMissing]].

@@ migratePhotos
**`migratePhotos()`** runs once, a moment after the app starts ([[app/1330-start-up.js]]). It goes through every stored photo; any old-style `Blob` is read (which moves it to the new form through [[PH]]'s `get`), and any that can't be read is counted. If more are missing than last time, a toast says how many and tells the user to add them again where they see **Photo missing**. The count is remembered so the message doesn't repeat on every start.

@@ shrink
**`shrink(file, max, q)`**: a new photo is drawn onto a canvas no larger than `max` pixels on its long side (1600 for visit photos, 1400 for headstones) and saved as a JPEG at quality 0.82. A 12-megapixel phone photo of several megabytes becomes a few hundred kilobytes, which keeps the store, and backups, a sensible size. Modern browsers apply the photo's rotation (EXIF) when drawing it, so portrait photos stay upright.
