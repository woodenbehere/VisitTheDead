---
title: Dates, days and saving
summary: Day keys like 2026-12-24, moving between days, dates for people to read, Easter, "3 weeks ago", and saving.
---
How the app writes and compares days, and [[save]]. The chapter [[days-and-dates|Days and dates]] explains why a day is kept as text.

@@ ^
**`pad(n)`** writes a number with two digits: `7` becomes `07`.

@@ dk
**`dk(d)`** makes a **day key**, `YYYY-MM-DD`, from a date or a time, in the phone's own time zone. It reads the local year, month and day rather than slicing `toISOString()` (which is UTC and would put an evening visit in the Americas on the next day).

@@ fromDk
**`fromDk(k)`** turns a key back into a date at local midnight.

@@ addDays
**`addDays(k, n)`** moves a key by whole days, through `setDate`, which handles month and year ends: `addDays('2026-12-31', 1)` is `2027-01-01`.

@@ todayK
**`todayK()`** is today's key.

@@ daysBetween
**`daysBetween(a, b)`** counts days from one key to another, rounded because a day with a daylight-saving change is 23 or 25 hours long.

@@ fmtDate
Dates for people, in the phone's own language and style through `toLocaleDateString`: **`fmtDate`** ("Thu, Dec 24, 2026"), **`fmtLong`** ("Thursday, December 24"), **`fmtShort`** ("Dec 24") and **`fmtTime`** ("10:30 AM").

@@ fmtYMD
**`fmtYMD(k)`** writes a birth or death date in full ("April 12, 1931"), or nothing when the date wasn't given.

@@ num
**`num(n)`** adds thousands separators.

@@ easterDate
**`easterDate(y)`**: the date of Easter Sunday in year `y`, by the "anonymous Gregorian" calculation (also called the Meeus/Jones/Butcher method). It's used only by the **Easter Hope** achievement (a visit in the week after Easter). The chapter [[days-and-dates|Days and dates]] has a live example that lists it for several years.

@@ ago
**`ago(k)`**: how long ago a day was, the way a person would say it: "today", "yesterday", "9 days ago", "3 weeks ago", "5 months ago", "2 years ago". It appears under each loved one as **Last visit …**.

@@ yearOf
**`yearOf(k)`** is the year part of a date, or nothing.

@@ save
**`save()`** stamps `updatedAt` and writes `state` to the phone as text. If storage refuses (usually because it's full), a toast says so; the change still shows on screen but isn't kept.
