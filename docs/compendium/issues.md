Found by hand while writing this book. Each says where to look and what could be done. None has been fixed yet.

## [medium] [Privacy] The coordinate examples point to a real town
The Coordinates field's placeholder, the help line under it, and the "couldn't be read" message all use `30.84712, -93.28851` (and the same spot in degrees, minutes and seconds), which is a real town. Anyone using the app or reading the public code sees it. See `src/index.template.html` (the `fCoord` field and its hint) and [[applyCoord]] in [[graves/0722-pin-the-grave.js]]. The screenshots in this book swap in the made-up sample spot, but the app itself still shows it.

**Fix:** use a neutral example everywhere, such as `27.50012, -90.50034` (open sea), or a famous public landmark.

## [medium] [Data safety] Tapping outside a confirm box, or Escape, skips its "No"
The confirm box has a cancel step (`cancelCb`) that brings back the screen you came from. Tapping the dimmed backdrop or pressing Escape only hides the box, so the cancel step never runs ([[ui/1100-overlays-toast-and-light.js]], [[ui/0400-confirm-box.js]]). For **Delete this visit?** that means Edit this visit was already closed without saving, so changes to its date or note are lost and nothing is left on screen; for **Unmark this?** the calendar day doesn't come back.

**Fix:** route backdrop taps and Escape on `confirmOverlay` through the same code as **Cancel** (`$('confirmNo').click()`).

## [medium] [Correctness] At the end of the prayers, ✕ on a controller does nothing
[[padStep]] (written for Rose Garden of Mary) presses `#finishBtn` once every prayer is said. This app's finish buttons are `#finVisit` and `#finHome` ([[doneBox]]), so the press finds nothing. See [[prayers/0990-game-controller.js]].

**Fix:** decide what ✕ should do here: press **At the grave** (the usual case at a cemetery), or move the focus to the two buttons so a second press chooses. Keep the rest of the controller code as it is.

## [medium] [Correctness] Achievements and anniversaries on February 29
Someone who died on February 29 has an anniversary only in leap years: [[anniversaries]] and [[earnedDates]] match the month and day exactly, so the Today card, the calendar's gold dot and **Faithful Remembrance** skip three years in four. Birthdays on February 29 have the same problem.

**Fix:** in a non-leap year, treat February 28 (or March 1, as the family prefers) as the day for `02-29`.

## [low] [Correctness] "Faithful Each Week" counts Sunday in the wrong week during daylight saving time
[[earnedDates]] numbers weeks by dividing the time since Sunday, January 4, 1970 (local midnight) by 7 days. In summer, local midnight is an hour earlier than in January, so every Sunday's number comes out one week too low: weeks run Monday to Sunday in summer and Sunday to Saturday in winter. A Sunday visit can join or break a run of weeks wrongly. Checked: July 5, 2026 (a Sunday) gets the same week as July 4.

**Fix:** count whole days with [[daysBetween]] from `'1970-01-04'`, then divide by 7.

## [low] [Correctness] A shared-grave link adds a duplicate, and doesn't check its values
[[checkHashImport]] always adds a new loved one, even if the same person is already in the list, while **Add from a family file** matches them ([[findSame]]) and only fills gaps. It also accepts the link's dates and pin without the checks a family file gets (date format, latitude and longitude in range, notes length).

**Fix:** use [[findSame]] and [[fillsFor]] for links too, and the same checks as [[sharing/1210-add-from-family-file.js]].

## [low] [Correctness] Two different people with the same name can be merged
[[findSame]] treats a person in a family file as already present when the names match and either date of death is blank. Two relatives of the same name (a father and son, say), one entered without dates, would be merged, and the details filled into the wrong one. Two people with the same name in one file aren't checked against each other either.

**Fix:** require a matching date of death (or birth) when both people have one, and show the match in the list ("Already in your list") so it can be unticked; it already does the latter, so the risk is mainly a person entered without dates.

## [low] [Data] Visit photo captions show when the photo was added, not the visit
In Edit this visit, each photo is captioned with the time it was added ([[drawMemGrid]]). A photo added at home a week later says a different day from the visit itself.

**Fix:** caption with the visit's own date, or show "added …" only when it differs.

## [low] [Performance] Backups hold every photo as text
**Save a backup** turns every photo into a `data:` URL inside one JSON string ([[app/1300-backup-and-restore.js]]). Text is about a third bigger than the photo, and the whole file is built in memory at once; with hundreds of photos on an older phone this could be slow or fail.

**Fix:** write the backup in parts with a `Blob` built from an array of pieces, or offer a backup without photos alongside the full one.

## [low] [Usability] Mark a visit allows the same visit twice
Nothing warns when a grave visit for the same person is already marked that day ([[calendar/0310-mark-a-visit.js]]), so tapping **Mark it** twice, or marking a visit after finishing the prayers at the grave, counts two visits toward the achievements.

**Fix:** if there's already a visit of the same kind for the same people that day, ask "Mark another?".

## [low] [Usability] The calendar always starts on Sunday
[[drawCal]] always puts Sunday first. Many countries start the week on Monday.

**Fix:** use the phone's setting where the browser offers it (`Intl.Locale(...).weekInfo.firstDay`), with Sunday as the fallback.

## [low] [Usability] Walking to the grave doesn't keep the screen on
On the walk the phone may dim and lock, which stops the GPS updates until it's woken ([[graves/0730-walk-to-the-grave.js]]).

**Fix:** ask for a screen wake lock (`navigator.wakeLock.request('screen')`) while the screen is open, and release it in [[closeFind]].

## [low] [Usability] A long toast can cover the bottom buttons
Messages such as "Finding your location…" sit at the bottom of the screen over the sheet's buttons for a few seconds ([[toast]]).

**Fix:** raise the toast above an open sheet's foot, or show GPS progress in the sheet's own status line.

## [low] [Translation] Latin written for the app needs checking
The Latin of St. Gertrude's prayer, the singular forms of the parents' prayers, and *Iesu, Maria, Ioseph, vos amamus; salvate animas* were written for the app rather than taken from an approved text ([[data/0020-prayer-texts-latin.js]]).

**Fix:** have someone who knows Church Latin review them, and note the source of each text in the file.

## [low] [Look] The browser bar is Marian blue, the app violet
`theme-color` in the page and the manifest is `#23457d`, Rose Garden of Mary's blue ([[manifest.webmanifest]]), while this app's accent is violet.

**Fix:** set both to the app's violet (`#45295f` or `#6a4a8c`), or keep the blue on purpose.

## [low] [Readability] Leftovers from Rose Garden of Mary in the stylesheets
`.prayer p.lines` (St. Joseph's prayer in lines) and `.hm-rose.gap` are never used here, and several comments still speak of the rosary, mysteries and decades ([[src/css/0100-prayer-lines.css]], [[src/css/0120-prayer-header.css]], [[src/css/0130-next-prayer.css]], [[src/css/0220-today-picks.css]]).

**Fix:** remove the unused rules and update the comments.

## [low] [Robustness] Small things that depend on outside sites or guesses
- Leaflet's layers button draws its icon from an image on the CDN; offline before Leaflet's images are cached, it can show an empty square ([[makeMap]]).
- [[isIOS]] guesses an iPad from "Mac with a touch screen", which could misfire on future devices.
- [[INDUL_TEXT]] is fixed text; when the Apostolic Penitentiary extends the November indulgence (as it has in some years), the note won't say so.

**Fix:** draw the layers icon in SVG; prefer feature tests to device guesses; keep the indulgence note general or add a line pointing to the year's decree.
