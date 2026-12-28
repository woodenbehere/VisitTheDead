# Changelog

Newest first. The version is the one in the footer and in `sw.js`.

## v22 — 2026-12-28

- **Every name shows on the map, however far out you zoom.** Pins that would cover each other are joined into one pin, with every name stacked above it and a gold badge saying how many. Zooming in splits them again.
- **Tapping a joined pin** zooms in until its graves separate. Graves too close to ever separate (side by side in one plot) list their names instead; choosing one opens their page.

## v21 — 2026-12-27

- An update to this app no longer clears the other Parden apps' offline copies. All the apps share one address (woodenbehere.github.io) and so one set of caches; the service worker now clears only this app's own old caches.

## v20 — 2026-12-27

Photos that stay put:

- **Photos are kept in small pieces inside the database.** Chrome, Brave and other Chromium browsers keep any database entry over about 64 KB as a loose file beside the database; every photo was one, and those loose files are what went missing. v15's change didn't avoid it. Each photo is now stored in 32 KB pieces, which stay inside the database. Existing photos are moved over automatically a moment after the app opens.
- **Bring back missing photos** (with the backup buttons): restores only the photos this phone has lost from a backup, keeping everything else, including visits and photos added since.
- **The home page says how many photos aren't in a backup yet**, with a Save a backup button, until the next backup.
- A damaged photo (a missing piece) shows as missing rather than broken.

## v19 — 2026-12-25

The 17 items on the compendium's review list:

- **Privacy:** the coordinates field's examples now use a made-up spot out at sea, not a real town.
- **Confirm boxes:** tapping outside one, or Escape, now acts as Cancel, so cancelling "Delete this visit?" that way brings Edit this visit back with your changes. Escape on Edit a loved one goes back to their page.
- **Game controller:** at the end of the prayers, ✕ chooses At the grave (△ From home) and ✕ again finishes; ○ un-chooses.
- **February 29:** remembered on February 28 in other years: the Today card, the calendar, Faithful Remembrance and Birthday Remembered.
- **Faithful Each Week:** weeks counted in whole days, so daylight saving time no longer puts Sunday in the week before.
- **Shared-grave links:** someone already in your list is filled in, not added twice; a link's dates, pin and notes are checked like a family file's.
- **Family files:** a match on the name alone is left unticked with a note (it might be another relative of the same name); dates of birth must agree too; the same person twice in one file is listed once.
- **Visit photos:** captioned with the visit's day; one added later says "added …".
- **Backups:** built a photo at a time, with progress and the final size.
- **Mark a visit:** asks before marking the same visit twice on one day.
- **Calendar:** the week starts on the phone's own first day (Monday in much of Europe).
- **Walk to the grave:** keeps the screen on while open, where the browser allows.
- **Messages:** over an open sheet they appear at the top, and taps pass through them.
- **Latin:** each text made for the app now says where it comes from (St. Gertrude's prayer exists only in English; the parents' prayers follow the Missal's form for both parents).
- **Leftovers:** unused Rose Garden of Mary styles removed, comments updated; the layers button's icon is drawn in the page, so it shows offline; a sturdier iPhone and iPad check; the indulgence note mentions yearly extensions.
- The browser bar's blue was left as it is: it matches the app's title and buttons.

## v18 — 2026-12-24

- The Code Compendium, at `compendium/`: every file of the app explained, with chapters on the map and pinned graves, the prayers for the dead, and the visit calendar and photos, 14 live examples, screenshots with made-up sample graves, and a list of problems found (not yet fixed). It installs as its own app.
- The service worker leaves `compendium/` to its own offline worker. Nothing else in the app changed.
- The smoke test also opens the PIN screen, and shows a made-up spot in place of the app's coordinate examples in its screenshots.

## v17 — 2026-12-24

- The code is now split into readable files under `src/` with a build, code map, lint, smoke test and CI. The built app is identical apart from the version number.

## v16 — 2026-12-15

- The arrow turns with you while walking to a grave
  - Fix: newer Chrome/Brave also have the iPhone-style compass permission call, so Android phones were treated as iPhones and the compass never started unless "Turn on the compass" was tapped. It now always listens; the link only appears if no compass reading arrives
  - No compass (e.g. Brave blocking sensors): the arrow follows the way you are walking, from GPS, after a few steps
  - Straight up = heading toward the grave; the arrow turns gold and says "On track" within 25 degrees. The N on the ring turns to stay on real north
  - Smoother compass readings, with a final catch-up so the arrow settles

## v15 — 2026-12-14

- Sturdier photo storage
  - Photos are now saved as their bytes inside the app's database instead of as browser-managed blob files, which Chromium browsers (Brave, Chrome) can lose after the browser updates while the rest of the app's data survives
  - Existing photos are moved over automatically on the first start
  - A photo that can no longer be read shows a clear note ("Photo missing" / "The headstone photo is missing… add it again") instead of a broken image, and Edit offers "Add the photo again"; a one-time message says how many

## v14 — 2026-12-14

- Share loved ones with family, separate from your backup
  - Share loved ones with family (under Your Loved Ones): pick who to share, with or without headstone photos; makes a file holding only names, dates, cemeteries, plots, grave notes and exact pins. Visits, prayers, visit photos and notes, reflections and achievements are never included
  - Add from a family file: choose who to add; adds to your list without replacing anything. Someone already in your list only gets details you're missing (pin, headstone photo, cemetery, dates); yours are never changed
  - Picking a full backup there offers just the people in it
  - Restore a backup now asks first, since it replaces everything on the phone

## v13 — 2026-12-14

- Delete a visit
  - Delete this visit button on the Edit this visit screen, and a Delete link beside Edit on each visit of a loved one's page
  - Always asks first (Keep it / Delete), naming the visit and any photos or note that go with it; Keep it returns you to where you were
  - Calendar, stats and achievements update right away

## v12 — 2026-12-14

- Edit a visit
  - Edit (on each visit in the calendar day popup and on a loved one's page) opens Edit this visit: change the date, Visited the grave / Prayed from home, and who it was for, along with its photos and note
  - Moving a visit keeps its time of day; the calendar follows it to the new date; achievements are recounted
  - A future date or no one chosen is refused with a message

## v11 — 2026-12-14

- Mark visits on any past date
  - Date of the visit field in Mark a visit, from any day in the past up to today (a future date is refused with a message)
  - The calendar jumps to that month and now reaches back to it
  - Old visits count toward achievements on their own dates
  - Built on v10: controller support (X/Circle, D-pad, right stick) unchanged; controller presses are ignored while typing in the date box

## v10 — 2026-12-14

- Sturdier controller scrolling, D-pad up/down also scrolls

## v9 — 2026-12-14

- Right stick on a game controller scrolls long prayers

## v8 — 2026-12-14

- Circle on a game controller goes back one prayer

## v7 — 2026-12-14

- PlayStation controller support (X = next prayer, D-pad left = back)

## v6 — 2026-12-14

- Navigate with Google Maps
  - Navigate button on each loved one's page, on Walk to the grave, and in the Map view's Nearest list
  - Opens Google Maps (the app when installed) in turn-by-turn driving mode from your current location to the exact pinned grave
  - No pin yet: navigates to the cemetery by name; neither: a short message

## v5 — 2026-12-14

- Type in a grave's coordinates
  - New Coordinates field under the map in Add/Edit: decimal degrees, degrees-minutes-seconds, or degrees + decimal minutes, with N/S/E/W or +/-
  - Set pin (or Enter) moves the pin there and centers the map; a clear message if the text can't be read
  - The field follows the pin when you drag it, tap the map or use GPS
  - Pin status and the loved one's page show both decimal and DMS

## v4 — 2026-12-13

- Pick up where I left off
  - Reopening the prayers (after ×, leaving the app or closing it) opens the section with the next prayer and jumps straight to it, 4px under the header (same alignment as the next-prayer auto-align)
  - Every prayer said but not finished: lands on the Finish buttons
  - Not started today, or already finished: opens at the top as before (previously section 1 opened even before starting)
  - Grows the bottom spacer when needed so the closing prayers can reach the top
  - Progress was already saved on every tap and swipe and resets each new day

## v3 — 2026-12-13

- No PIN-screen flash on opening; code cleanup
  - With no PIN set, a tiny script in the page head hides the PIN screen before anything is drawn, so it no longer flashes while the app loads
  - Removed 98 unused style rules left over from Rose Garden of Mary (novena grid, rosary meter, verse lists, history list…): 7 KB smaller
  - Achievements only write to storage when something changed (was every load)
  - Loved-ones list indexes visits once instead of re-sorting them per person
  - A missing photo shows the headstone icon instead of a broken image
  - Tidied the confirm box, Forgot PIN handler, prayer icons; removed dead code

## v2 — 2026-12-13

- Real candles in the prayer header
  - Each prayer is a cream wax candle on a gold holder with a wick, in place of the plain outlines that looked like empty boxes
  - Its flame lights (with a soft glow) as the prayer is said; all candles turn gold when every prayer is said
  - Darker wax in dark mode so unlit candles stay visible

## v1 — 2026-12-13

- Visit the Dead
  - Loved ones with dates, cemetery, plot, headstone photo and the exact grave pinned by GPS (drag to fine-tune on satellite or street map)
  - Walk to the grave: live distance and arrow, plus driving directions
  - Prayers for the dead in four icon rows with the swipeable next-prayer box, English | Latin, DR | WEB, V. | R., text size (Rose Garden of Mary style)
  - Visits and prayers on a calendar; photos and a note for each visit
  - 28 achievements, Nov 1-8 indulgence note, share with family, backups with photos, optional PIN, offline service worker
