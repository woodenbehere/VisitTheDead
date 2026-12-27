---
title: Add loved ones from a family file
summary: Reading a family file or a full backup, matching people already in the list, and adding them or filling in what's missing.
---
@@ ^
**`impPeople`**: the people in the file being added, each with the match found and what could be filled in.

@@ sameName
**`sameName(a, b)`**: names equal ignoring case and extra spaces.

@@ datesAgree
**`datesAgree(l, p)`**: the dates of birth and death don't disagree: each is blank on one side, or equal.

**`samePin(l, p)`**: both graves pinned within 3 m of each other, with the same surname (a different spelling of the first name, say).

@@ findSame
**`findSame(p, list)`**: is this person already in the list (or in `list`, used to find the same person twice in one file)? Yes if the names match and no dates disagree ([[datesAgree]]), or it's the same grave ([[samePin]]).

**`sureSame(l, p)`**: a match is *sure* when a date or the grave agrees. A name alone might be a different relative of the same name, a father and son entered without dates, say, so such a match is shown unticked and explained, not filled in automatically.

The chapter [[sharing-and-backup|Sharing with family, and backups]] has a live example.

@@ FILL_NAMES
**`FILL_NAMES`**: how each fillable detail is named in the list ("grave pin", "headstone photo"…).

@@ validDay
**`validDay(v)`**: a date written `YYYY-MM-DD`.

@@ filePin
**`filePin(p)`**: the file has a usable pin: two numbers within range.

@@ fillsFor
**`fillsFor(l, p)`**: what a match is missing that the file has: the pin, the headstone photo, the cemetery, the plot, the dates. What you already have is never changed.

**`newLovedFrom(p)`**: a new loved one from a family file or a shared link, every field checked and trimmed: names to 120 characters, notes to 4,000, dates only if they look like dates, the pin only if both numbers are in range. So a damaged or hand-edited file or link can't put odd values into saved data.

**`fillLoved(l, p, fill)`**: fills in the missing details on someone already in the list, the headstone photo included (with `photoAt`, so it counts as not yet backed up).

@@ openImpLoved
**`openImpLoved(people, fromBackup)`**: the sheet. The same person twice in one file is listed once. New people are ticked; someone surely already in the list shows "Already in your list · adds the grave pin, birth date", or is greyed out if there's nothing new; a name-only match is unticked, with "Same name as someone in your list, with no dates to compare", and ticking it fills in theirs. A full backup gets an extra line: only its people are added; your visits and prayers aren't touched.

@@ "$('impLClose')"

@@ "$('impLGo')"
**Add**: for matches, fills in only the missing details ([[fillLoved]]); for new people, makes a fresh loved one ([[newLovedFrom]]) with its headstone photo. Then saves, refits the map, checks achievements and says what was done ("Rose Example added · 1 updated").

@@ readJson
**`readJson(f, cb)`** reads a file as JSON, giving `null` if it isn't.

@@ "$('lovedFile').onchange"
**Add from a family file**: accepts a family file, or a full backup (offering only its people, with their headstone photos). Anything else: "That file isn't a Visit the Dead loved-ones file".
