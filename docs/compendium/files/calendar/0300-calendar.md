---
title: The calendar
summary: The month grid of visits and prayers, moving between months, and the pop-up for a day.
shots: 390-light-10-calendar-day
---
@@ ^
**`calMonth`** is the month on show (`{ y, m }`), `null` until first drawn. [[openMark]] and editing a visit set it, so the calendar follows a visit to its month.

@@ WEEK_START
**`WEEK_START`**: the first day of the week, from the phone's language and region: 0 for Sunday (the United States), 1 for Monday (most of Europe). The browser's `Intl.Locale` week information says which; a browser without it gets Sunday.

@@ drawCal
**`drawCal(st)`** draws a month. It works out how many days it has and how many blank cells come before the 1st (`lead`), counting from [[WEEK_START]]. The weekday letters are written by the browser in the phone's language, starting from the same day (January 4, 1970 was a Sunday, so it's a handy fixed date to count from). How far back you can go: to the month of the first visit, or a year back, whichever is earlier. Forward: only to this month.

@@ drawCal / for (let d = 1
Each day is a button:

| Look | Meaning |
|---|---|
| Filled violet (`p2`) | A grave visit that day |
| Pale violet (`p1`) | Prayed from home, no visit |
| Ring (`today`) | Today |
| Gold dot (`an`) | A loved one's anniversary of death |
| Gold star | A reflection was written |
| Greyed, not tappable | A day still to come |

The spoken label for screen readers says all of that in words ("Tuesday, December 22, grave visit, has a reflection"). The legend under the grid counts the month's visit days.

@@ drawCal / $('calPrev').onclick
The ‹ and › buttons move a month and redraw.

@@ "$('calCard').addEventListener('click', e => {"
One listener on the whole card handles every day button (they're redrawn often, so listening on each would mean re-wiring them every time). Tapping a day opens its pop-up.

@@ calDayK
**`calDayK`** is the day the pop-up shows; **`openCalDay(k)`** opens it.

@@ drawCalDay
**`drawCalDay()`**: the day's heading, any anniversary, and each visit or prayer with its time, where (at the grave or from home), whether the prayers were said in the app, Latin, and its photo count. Each has **Edit** (the visit's date, people, photos and note: [[openMem]]) and **Unmark**. The day's reflection shows below, with buttons to add or edit it and to mark a visit on this day.

@@ "$('calDayList').addEventListener('click', e => {"
**Edit** opens the visit; **Unmark** asks first (naming the visit, and warning that its photos go too), then removes it and reopens the day, now updated. **Keep it** goes back to the day.

@@ "$('calDayClose')"
The pop-up's other buttons: close, the reflection ([[openRefl]], which comes back here afterwards), and **Mark a visit this day** ([[openMark]] for that date).
