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

## Storing them in pieces

The photo store, [[PH]], is a small wrapper around the browser's database, IndexedDB. Each photo is cut into 32 KB pieces, saved together in one transaction, with a small entry saying how many pieces and how many bytes in all.

Why pieces: Chrome and the browsers built on it (Brave, Edge, Samsung Internet) keep any database entry over about 64 KB as a loose file beside the database. Those loose files are what went missing after some browser updates and clean-ups, taking the photos with them while their names stayed. v15 stored the photo's bytes rather than a `Blob`, but a whole photo was still one big entry, so it was still a loose file. Pieces of 32 KB stay inside the database. Older photos are moved into pieces a moment after the app starts ([[migratePhotos]]).

On reading, every piece must be there and add up to the right size; if not, the photo is shown as missing rather than broken.

## Showing them

Screens are built as HTML text, so a photo is written as `<img data-ph="v:…">`, and [[hydrate]] fills in each picture's address afterwards. Addresses are made once per photo and reused. Tapping a photo opens it full screen, with whose it is and when, and **Delete**, which takes two taps ([[visits/0510-photo-viewer.js]]).

## When one is missing

If a photo can't be read, the app says so where it was, rather than showing a broken image ([[photoMissing]]): a headstone icon in the list, a note on the loved one's page, a dashed **Photo missing** tile among a visit's photos. If more are missing than last time, a toast says how many.

A backup made earlier still has them. **Bring back missing photos** takes just the missing ones from it, leaving everything else as it is ([[app/1305-bring-back-photos.js]]). The home page says how many photos aren't in a backup yet, so there's always a recent copy ([[unbackedPhotos]]).

Photos are never shared with family unless you tick **Include headstone photos** when sharing, and visit photos never are. Backups include every photo.
