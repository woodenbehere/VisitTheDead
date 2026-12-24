---
title: Labels and texts
summary: Today's reading, each prayer's label in the next-prayer box, and the text shown for it.
---
@@ ^
**`readChoice`**: a reading chosen from the menu, for today only.

@@ readIdx
**`readIdx()`**: today's reading: the chosen one, or the day of the year modulo 7, so it changes each day and cycles through all seven every week.

@@ beadLabel
**`beadLabel(seq, i, withCount)`**: the name of a prayer for the next-prayer box and the icons' spoken labels. With `withCount`, the reading and the psalm add their reference ("Reading · Wisdom 3:1-3"). The prayer for the person is "Prayer for Rose"; in Latin, *Oratio pro defuncta* (or *defuncto*).

@@ prayerBody
**`prayerBody(kind)`**: the text shown for a prayer, in the chosen language, filled in for the person ([[fill]]). Three are built specially:

- **Out of the Depths**: one paragraph per verse, alternating leader and everyone, then Eternal Rest "in place of the Glory Be".
- **The reading**: the text with its reference.
- **The parents' prayer**: the father's or mother's form.
