---
title: Photos of each visit
summary: Headstone photos and visit photos: taking them, shrinking them, storing the bytes, showing them, and what happens when one goes missing.
shots: 390-light-9-edit-visit
---
Two kinds of photo, kept the same way ([[core/0120-photo-store.js]]):

| Photo | Key | Taken from |
|---|---|---|
| A loved one's **headstone** | `h:<loved one's id>` | Add or Edit ([[graves/0724-headstone-photo-and-save.js]]) |
| A **visit's** photos, any number | `v:<new id>` | Edit this visit, or **Take a photo of this visit** after praying ([[addMemPhotos]]) |

!shot 390-light-9-edit-visit | Editing a made-up visit: two drawn photos and a note

## Taking one

**Take a photo** opens the back camera; **Choose photos** opens the phone's pictures, several at once. Each photo is drawn onto a canvas no bigger than 1,600 pixels on its long side (1,400 for a headstone) and saved as a JPEG ([[shrink]]). A 12-megapixel photo of several megabytes becomes a few hundred kilobytes: plenty for a phone screen, and it keeps backups a sensible size.

## Storing the bytes

The photo store, [[PH]], is a small wrapper around the browser's database, IndexedDB. Each photo is stored as `{ t: 'image/jpeg', b: <the bytes> }`. Storing the bytes themselves, not a `Blob`, is the v15 fix: Chromium browsers keep a stored `Blob` as a separate file, and those files could vanish after an update while the database still listed them. Old photos are moved to the new form once, a moment after the app starts ([[migratePhotos]]).

## Showing them

Screens are built as HTML text, so a photo is written as `<img data-ph="v:…">`, and [[hydrate]] fills in each picture's address afterwards. Addresses are made once per photo and reused. Tapping a photo opens it full screen, with whose it is and when, and **Delete**, which takes two taps ([[visits/0510-photo-viewer.js]]).

## When one is missing

If a photo can't be read, the app says so where it was, rather than showing a broken image ([[photoMissing]]): a headstone icon in the list, a note on the loved one's page, a dashed **Photo missing** tile among a visit's photos. If more are missing than last time, a toast says how many. A backup made earlier still has them, and restoring it brings them back.

Photos are never shared with family unless you tick **Include headstone photos** when sharing, and visit photos never are. Backups include every photo.
