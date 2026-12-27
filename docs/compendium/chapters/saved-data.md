---
title: The saved data
summary: What's kept on the phone and where: the loved ones and visits as text, the photos as bytes, the settings, and how old data is kept working.
---
Everything stays on the phone. There is no account and no server; the app never sends anyone's names, graves or photos anywhere. That's why backups ([[sharing-and-backup|Sharing with family, and backups]]) matter.

## Two stores

| Store | What's in it | Why there |
|---|---|---|
| `localStorage`, key `visitdead-data` | `state`: loved ones, visits, reflections, achievements | Small text, read at once when the app opens |
| IndexedDB `visitdead-photos`, store `p` | Every photo, in 32 KB pieces | Photos are far too big for localStorage, which holds a few megabytes in all |

Settings each have their own small key: `visitdead-data-lang`, `-bible`, `-role`, `-fs` (text size), `-mode` (which view), `-layer` (satellite or map), `-rows` (today's prayer progress), `-sec` (gold sections), `-photos-missing`, plus `visitdead-theme` and `visitdead-pin`.

## The shape of `state`

Described in full in [[src/types/app.d.ts]], so VS Code can autocomplete it:

```js
{
  loved: [ { id, name, sex: 'm'|'f', relation, born, died, cemetery, plot, notes,
             lat, lng, acc, pinnedAt, photo: true|false, createdAt } ],
  visits: [ { id, at, day: 'YYYY-MM-DD', kind: 'visit'|'prayer', ids: [...], src, lang,
              photos: [ { k: 'v:…', at } ], note } ],
  reflections: { 'YYYY-MM-DD': { text, updatedAt } },
  badges: { first: '2026-11-02T…', prayed1: '…', … },
  v, updatedAt
}
```

- A visit's `ids` lists the loved ones it was for; an empty list means **all the faithful departed**.
- `day` is kept beside `at` so a visit marked for a past day counts on that day, wherever the phone travels.
- A loved one with `lat` and `lng` has their grave **pinned**; `acc` is how sure the GPS was, in metres.
- `photo: true` means a headstone photo is stored under `h:<id>`; a visit's photos are under their own `v:` keys.

## Loading and saving

On opening, the saved text is read and merged over [[blankState]], so a field added in a later version gets its default and older data keeps working ([[core/0100-settings-and-saved-data.js]]). If it can't be read, the app starts empty rather than failing to open.

[[save]] writes the whole of `state` after each change. If the phone refuses (full storage), a toast says so.

## Photos, and the v15 and v20 changes

Photos are first shrunk ([[shrink]]) to at most 1,600 pixels, a few hundred kilobytes. Until v15 they were stored as `Blob`s, and from v15 to v19 as one entry of bytes each. Either way, Chromium browsers (Chrome, Brave, Edge) keep any database entry over about 64 KB as a loose file beside the database, and after some updates or clean-ups those files went missing while the database still pointed at them: the "Photo missing" problem. Since v20 each photo is cut into 32 KB pieces, which stay inside the database itself ([[PH]]). [[migratePhotos]] moves older photos into pieces once, and counts any already lost.

Lost photos can be brought back from any backup that has them, without replacing anything else ([[app/1305-bring-back-photos.js]]); the home page says how many photos aren't in a backup yet ([[unbackedPhotos]]).
