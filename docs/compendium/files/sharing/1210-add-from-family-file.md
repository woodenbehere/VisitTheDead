---
title: Add loved ones from a family file
summary: Reading a family file or a full backup, matching people already in the list, and adding them or filling in what's missing.
---
@@ ^
**`impPeople`**: the people in the file being added, each with the match found and what could be filled in.

@@ sameName
**`sameName(a, b)`**: names equal ignoring case and extra spaces.

@@ findSame
**`findSame(p)`**: is this person already in the list? Yes if:

- the names match and the dates of death don't disagree (either is blank, or they're equal); or
- both graves are pinned within 3 m of each other and the surnames match (a different spelling of the first name, say).

The chapter [[sharing-and-backup|Sharing with family, and backups]] has a live example.

@@ FILL_NAMES
**`FILL_NAMES`**: how each fillable detail is named in the list ("grave pin", "headstone photo"…).

@@ validDay
**`validDay(v)`**: a date written `YYYY-MM-DD`.

@@ filePin
**`filePin(p)`**: the file has a usable pin: two numbers within range.

@@ fillsFor
**`fillsFor(l, p)`**: what a match is missing that the file has: the pin, the headstone photo, the cemetery, the plot, the dates. What you already have is never changed.

@@ openImpLoved
**`openImpLoved(people, fromBackup)`**: the sheet. New people are ticked; someone already in the list shows "Already in your list · adds grave pin, birth date", or is greyed out if there's nothing new. A full backup gets an extra line: only its people are added; your visits and prayers aren't touched.

@@ "$('impLClose')"

@@ "$('impLGo')"
**Add**: for matches, fills in only the missing details; for new people, makes a fresh loved one with a new id, checking and trimming every field (names to 120 characters, notes to 4,000), so a damaged or hand-edited file can't put odd values into saved data. Then saves, refits the map, checks achievements and says what was done ("Rose Example added · 1 updated").

@@ readJson
**`readJson(f, cb)`** reads a file as JSON, giving `null` if it isn't.

@@ "$('lovedFile').onchange"
**Add from a family file**: accepts a family file, or a full backup (offering only its people, with their headstone photos). Anything else: "That file isn't a Visit the Dead loved-ones file".
