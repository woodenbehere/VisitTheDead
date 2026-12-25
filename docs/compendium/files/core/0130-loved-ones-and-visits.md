---
title: Loved ones and visits
summary: Looking up loved ones and visits, adding and removing a visit, anniversaries and the numbers in Your Visits.
---
Small functions the screens use to read `state`, and the two that change the list of visits. The shapes are in [[src/types/app.d.ts]].

@@ ^
**`lovedById(id)`** finds a loved one, or `null`. **`hasPin(l)`** says whether their exact grave is pinned (both a latitude and a longitude). **`firstName(l)`** is the first word of the name, used on the small tiles ("Pray for Rose").

@@ lifeSpan
**`lifeSpan(l)`**: "1931 – 2015", with a `?` for an unknown year, or nothing when neither is known.

@@ sortedLoved
**`sortedLoved()`**: loved ones A to Z (a copy; `state.loved` keeps the order they were added).

@@ byDay
**`byDay()`** groups visits by day key, each day's list in time order. The calendar, streaks and achievements all start from it.

@@ sortedVisits
**`sortedVisits()`**: every visit, oldest first.

@@ visitsFor
**`visitsFor(id, kind)`**: one loved one's visits, optionally only `visit` (at the grave) or `prayer` (from home).

@@ addVisit
**`addVisit(o)`** records a visit or prayers. The day comes from the time it's given, so a visit marked for a past day counts on that day. New visits have no photos or note yet. After saving it redraws the screen and checks achievements, announcing any new one.

Two kinds, both counted as "prayers offered":

| `kind` | Meaning | Calendar |
|---|---|---|
| `visit` | At the grave (or a cemetery) | Filled violet day |
| `prayer` | Prayed from home | Pale violet day |

`src` says how it was recorded: `app` when the prayers were finished in the prayers sheet, `mark` from **Mark a visit**.

@@ removeVisit
**`removeVisit(id)`** deletes a visit and its photos. If that visit was today's finished prayers for someone, the prayers sheet's progress for them is reset too ([[resetPrayerProgress]]), so the sheet doesn't show "Prayers offered" for a visit that no longer exists. Achievements are recounted quietly.

@@ annivIn
**`annivIn(date, y)`**: the day a date (a death or a birthday) is remembered in year `y`. It's the same month and day, except that February 29 falls on February 28 in years that aren't leap years, so someone who died on February 29 isn't forgotten three years in four.

@@ annivOn
**`annivOn(date, k)`**: is day `k` an anniversary of that date? False when there's no date.

@@ anniversaries
**`anniversaries(k)`**: the loved ones whose date of death is remembered on that day ([[annivOn]]). The Today card and the calendar's gold dots use it.

@@ stats
**`stats()`**: the numbers in **Your Visits**.

- **Longest streak**: walk the sorted days, counting a run while each day follows the one before.
- **Days in a row**: count back from today; if nothing is marked today yet, count back from yesterday, so a streak isn't shown as broken in the morning before you've prayed.
- **Grave visits**, **prayers offered** (visits and prayers from home together) and **photos kept**.

Any day with a visit or a prayer counts toward a streak.
