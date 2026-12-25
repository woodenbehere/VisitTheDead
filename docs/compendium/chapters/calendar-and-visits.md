---
title: Visits and the calendar
summary: What a visit is, the ways one is recorded, editing and deleting, the calendar, anniversaries and days in a row.
shots: 390-light-10-calendar-day 390-light-8-mark-visit
---
A **visit** is one time you went to the grave, or prayed from home. Each is kept with its day, whom it was for, and any photos and note ([[saved-data|The saved data]]).

## Three ways to record one

| How | Kind | Notes |
|---|---|---|
| Finish the prayers **at the grave** or **from home** | `visit` or `prayer` | Recorded with the language used ([[finishPrayers]]) |
| **Mark a visit** | either | For prayers said from a booklet, or a visit last week: any past date, back to 1800 ([[calendar/0310-mark-a-visit.js]]) |
| A family member's visits | n/a | Not shared: a family file holds only the people ([[sharing-and-backup|Sharing with family, and backups]]) |

!shot 390-light-8-mark-visit | Mark a visit, for a made-up loved one

A visit marked for a past day is stamped at noon that day, so a change of time zone can't move it to the day before. If the same kind of visit for the same people is already marked that day, it asks before marking another. After marking a grave visit, **Edit this visit** opens at once, so a photo can be taken while you're still there.

## Editing and deleting

**Edit** (from a calendar day or a loved one's page) changes the date, at the grave or from home, and for whom; adds photos and a note; or deletes the visit, after asking ([[visits/0500-edit-a-visit.js]]). Deleting removes its photos too, and if it was today's finished prayers, that person's prayers start afresh ([[removeVisit]]). Achievements are recounted from scratch afterwards, so they always match what's saved ([[evalBadges]]).

## The calendar

!shot 390-light-10-calendar-day | A day on the calendar, with its visits

| Look | Means |
|---|---|
| Solid violet | A grave visit that day |
| Pale violet | Prayers from home |
| Gold dot | A loved one's anniversary of death |
| Gold star | A reflection was written |
| Ring | Today |

Weeks start on the phone's own first day of the week, Sunday in the United States and Monday in much of Europe ([[WEEK_START]]). It goes back to the month of the first visit (or a year, whichever is earlier), and not past this month. Tapping a day lists its visits, each with **Edit**, and offers **Mark a visit** and **Reflection** for that day ([[drawCal]], [[openCalDay]]).

## Days in a row

The stats card counts **days in a row** with any visit or prayer, and the **longest** run ever ([[stats]]). Today not yet marked doesn't break the run: it counts back from yesterday until today has something.

```try
id: streaks
title: Days in a row
kind: logic
show: stats
pull: byDay, addDays, dk, pad, fromDk
cut: state, todayK
inputs: Today has a visit = 'yes' | Not yet today = 'no'
ideas: Remove a day from the middle of `days` to break the run | Make a 30-day run with `Array.from({ length: 30 }, …)`
---
const todayK = () => '2026-12-24';
const days = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-10', '2026-12-21', '2026-12-22', '2026-12-23'];
if (input === 'yes') days.push('2026-12-24');
var state = { visits: days.map((d, i) => ({ id: 'v' + i, day: d, at: d + 'T12:00', kind: i % 2 ? 'visit' : 'prayer', ids: [], photos: [] })) };
const st = stats();
table([['Days in a row', st.cur], ['Longest streak', st.longest], ['Grave visits', st.visits], ['Prayers offered', st.total], ['Today', st.today]], ['', '']);
```

## Anniversaries

A loved one's date of death, each year, is an **anniversary**: the Today card says "Remembering Rose" on the day and lists those coming up in the next two weeks, and the calendar shows a gold dot ([[anniversaries]]). Someone who died on February 29 is remembered on February 28 in years that aren't leap years ([[annivIn]]).
