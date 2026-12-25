---
title: Mark a visit
summary: Marking a visit or prayers without praying in the app: the date, at the grave or from home, and for whom.
shots: 390-light-8-mark-visit
---
For visits made without the prayers sheet: praying from a booklet at the grave, or catching up on a visit from last week.

@@ ^
**`markK`** is the day being marked; **`markKind`** is `visit` or `prayer`.

@@ markHead
**`markHead()`** writes the title and "For today, Thursday, December 24" (or the chosen day, with its year).

@@ "$('markDate').addEventListener('change', () => {"
**Date of the visit**: any day in the past (back to 1800). A future date is refused with "That date hasn't come yet" and the field goes back to the last good date.

@@ openMark
**`openMark(k, preId)`** opens the box for a day, with **Visited the grave** chosen. The **For whom** list has everyone A to Z, plus **All the faithful departed**. It ticks the person it was opened for (from their page or an anniversary), or the only person if there's just one, or All the faithful departed if there's nobody yet.

@@ setMarkKind
**`setMarkKind(k)`** sets the two-way switch: **Visited the grave** or **Prayed from home**.

@@ "$('markGo').onclick"
**Mark it**: at least one box must be ticked. Ticking a person and All the faithful departed records just the person: the visit's `ids` list the people, and an empty list means all the faithful departed.

If the same kind of visit for the same people is already marked that day, a [[confirmBox]] asks first: **Mark another** marks it anyway (two visits in one day are possible), **Cancel** goes back to the form. This stops a double tap, or marking a visit already recorded by finishing the prayers, from counting twice toward the achievements.

@@ markIt
**`markIt(ids)`** marks it:

1. Today's visit gets the current time; a past day's gets noon, so time-zone shifts can't move it to another day.
2. The calendar moves to that month, the visit is saved ([[addVisit]]), and a toast prays for them.
3. For a grave visit, **Edit this visit** opens straight after ([[openMem]]), so a photo can be taken while you're still at the grave. It can just be closed.
