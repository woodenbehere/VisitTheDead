---
title: When each achievement was earned
summary: Working out every achievement's date from scratch, and announcing new ones.
---
Achievements aren't counted up as things happen; they're worked out afresh from everything saved. So editing or deleting a visit, or marking one for a past date, gives the right result automatically, and each medal shows the real date it was earned.

@@ ^
**`earnedDates()`** returns `{ id: when }` for every achievement earned. It starts from the visits in time order (`R`), the grave visits among them (`V`), and the visits by day.

- **Firsts and counts**: the first visit; the first prayers finished in the app; the first and fifth graves pinned (by when they were pinned); the first and 25th photo; the 10th, 25th, 50th and 100th visit; the 30th, 100th and 365th visit or prayer. Each is earned at the moment the count was reached.

@@ earnedDates / let run = 0
- **Days in a row**: walk the days with something marked; the 3-, 7- and 30-day badges are earned on the day each run first reaches that length.
- **Faithful Each Week**: weeks are numbered from a Sunday (January 4, 1970) in whole days ([[daysBetween]]), so daylight saving time can't move a Sunday into the week before; four grave visits in consecutive weeks earn it.
- **None Forgotten**: with at least two loved ones, the date when the last of them had their first visit.

@@ earnedDates / for (const v of V)
- **Grave visits on special days**: an anniversary of death or a birthday of someone the visit was for ([[annivOn]], so February 29 counts on the 28th in other years); November 2; Christmas Day to New Year's Day; Easter Sunday and the week after ([[easterDate]]).

@@ earnedDates / const vd = {}
- **Holy Souls Octave**: a grave visit on every one of November 1 to 8 of the same year (the days of the plenary indulgence). **Month of the Holy Souls**: something marked on every day of November.
- **Requiem Aeternam**: prayers finished in Latin. **Reflections**: the first and the tenth.

@@ evalBadges
**`evalBadges(announce)`** compares the result with what's saved: new ones are added (and announced if `announce`), dates that moved are corrected, and achievements no longer earned (after a visit is deleted) are taken away. It only saves when something changed, then redraws the card. Adding things announces; deleting doesn't.
