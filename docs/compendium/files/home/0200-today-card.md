---
title: The Today card
summary: Today's heading (an anniversary, the season or the usual words), a candle per prayer today, who to pray for, and the day's buttons.
shots: 390-light-2-home-sample
---
The first card: what today is, what's been done, and the quickest ways to pray or mark a visit.

@@ ^
**`drawToday(st)`** gets the [[stats]] already worked out by [[render]]. First it gathers what the card needs:

- today's visits and prayers (`list`), the [[season]], and loved ones whose **anniversary of death** is today ([[anniversaries]]);
- **coming up**: anniversaries in the next 14 days, nearest first, each on its day this year ([[annivIn]], so February 29 counts as the 28th in other years). A date already past this year is moved to next year before counting.

@@ drawToday / let title
**The heading.** In order of priority:

1. An anniversary today: "Remembering Rose", with "Rose Example died on this day in 2015".
2. The season: All Souls' Day, the Holy Souls Octave (day N of 8), or the Month of the Holy Souls.
3. Otherwise "Pray for the Faithful Departed", with the words of Eternal Rest.

@@ drawToday / const cand
**Today's candles**: one lit candle per visit or prayer today (an unlit one when there's none), and a line like "1 visit · 2 prayers from home today".

@@ drawToday / const picks
**Pray for…**: a tile for **All Souls** (all the faithful departed) and one per loved one, A to Z, by first name. Each tile says what's been done today for that person: **✓ Visited**, **✓ Prayed**, or **Anniversary**. A visited tile is filled violet; see [[src/css/0220-today-picks.css]].

@@ drawToday / $('todayCard').innerHTML
The card is written as one piece of HTML. Names go through [[esc]].

@@ drawToday / $('prayBtn').onclick
The buttons:

- **Pray for the Dead** opens the prayers ([[openPrayers]]). On someone's anniversary (just one), it opens their prayers; otherwise the prayers for all the faithful departed.
- A **tile** opens the prayers for that person (or All Souls).
- **Mark a visit** opens [[openMark]] for today, with the anniversary person ticked.
- **Unmark today's last** (shown when something is marked today) removes the latest one, after asking ([[confirmBox]]). The question says whose it was and whether its photos go too.
- **Write a reflection** and **See today** open the reflection box and today's calendar pop-up.

@@ drawToday / const n = $('indulNote')
The **indulgence note** below the card ([[INDUL_TEXT]]) shows from October 25 to November 8: a week's notice before the octave, and through it.

@@ whoText
**`whoText(r)`**: who a visit was for, as text ("Rose Example, Joseph Sample"), or "all the faithful departed". A person since removed from the list is left out.
