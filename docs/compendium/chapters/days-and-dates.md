---
title: Days and dates
summary: Why a day is kept as text like 2026-12-24, how the app moves between days, Easter, the Holy Souls season, and "3 weeks ago".
---
A visit has a moment (`at`, a full time) and a **day** (`day`, like `"2026-12-24"`). The calendar, streaks, anniversaries and achievements all work with days.

## Day keys

[[dk]] makes a day key from a date, in the phone's own time zone. Taking the first ten characters of `toISOString()` would be shorter, but that's UTC: an evening visit in the Americas would land on the next day.

Day keys are handy because they're text:

- they **sort** in date order, and compare with `<` and `>`;
- the month and day are `k.slice(5)`, so an anniversary is any day whose `slice(5)` matches the date of death ([[anniversaries]]);
- they work as **keys**: `state.reflections["2026-12-24"]`.

[[addDays]] moves through months and years correctly, and [[daysBetween]] rounds, because a day with a daylight-saving change is 23 or 25 hours long.

## How long ago

Under each loved one, **Last visit** says it the way a person would ([[ago]]). Change "today" below to see the steps:

```try
id: ago
title: "Yesterday", "3 weeks ago", "2 years ago"
kind: rules
show: ago
pull: daysBetween, fromDk, todayK, dk, pad, addDays
cut: todayK
inputs: Christmas Eve = '2026-12-24' | New Year's Day = '2027-01-01'
ideas: Say "a week ago" for 7 to 13 days: add `if (n < 14 && n >= 7) return 'a week ago';` before the days line | Switch to months sooner: change `60` to `45`
---
const todayK = () => input;
const days = [0, 1, 2, 9, 13, 14, 20, 45, 59, 60, 200, 729, 730, 1500];
table(days.map(n => [addDays(input, -n), n, ago(addDays(input, -n))]), ['Day', 'Days before', 'Shown']);
```

## Easter

The **Easter Hope** achievement is a grave visit in the week after Easter Sunday, so the app needs Easter's date in any year. [[easterDate]] uses the "anonymous Gregorian" method: a few lines of whole-number arithmetic that follow the Church's rule (the first Sunday after the Paschal full moon on or after March 21).

```try
id: easter
title: Easter Sunday, year by year
kind: logic
show: easterDate
pull: dk, pad
ideas: Check a year you know: add `2019` to the list (Easter was April 21) | Find the earliest Easter between 1900 and 2100 with a loop
---
const years = [2024, 2025, 2026, 2027, 2028, 2029, 2030, 2038];
table(years.map(y => [y, easterDate(y).toDateString()]), ['Year', 'Easter Sunday']);
```

## The Holy Souls season

November is the month of the Holy Souls. [[season]] tells the Today card, the prayers sheet and the achievements which part of it today is:

```try
id: season
title: All Souls, the octave, and the month
kind: rules
show: season
ideas: Add the Day of the Dead's eve: return a new `key` for October 31 | See it lose the octave: change `day <= 8` to `day <= 7`
---
const days = ['2026-10-31', '2026-11-01', '2026-11-02', '2026-11-05', '2026-11-08', '2026-11-09', '2026-11-30', '2026-12-01'];
table(days.map(d => { const s = season(new Date(d + 'T12:00')); return [d, s ? s.title : '(none)', s ? s.why : '']; }), ['Day', 'Season', 'Line under it']);
```

On November 1–8 the prayers sheet shows the note on the **plenary indulgence** for visiting a cemetery and praying for the dead, applicable only to the souls in purgatory (on the other days of the year, the indulgence is partial). The wording is in [[INDUL_TEXT]].
