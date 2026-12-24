---
title: Medals and the achievement pop-up
summary: Drawing each medal, the Achievements card, and the pop-up with its celebration.
shots: 390-light-13-achievement
---
@@ ^
Small drawing helpers, each placing a piece at `x, y` and scale `s`: **`txt`** (a number or word), **`starP`**, **`stoneP`** (a headstone with a cross on a strip of grass), **`candleP`** and **`heartP`**. Classes `m-ink`, `m-bg`, `m-leaf` and `m-rose` take their colours from the medal (gold and brown when earned, grey when locked).

@@ MEDAL_ICON
**`MEDAL_ICON`**: one drawing per kind of medal. When there's a label, the drawing shrinks and moves up to make room for it. The dove and lily reuse the prayer icons ([[DOVE]], the lily in [[DEC_ICON]]) with the classes swapped to the medal's.

@@ medalSvg
**`medalSvg(b, on)`**: a gold disc with a ring, the drawing, and for a locked medal a small padlock in the corner.

@@ drawBadges
**`drawBadges()`**: the Achievements card: "8 of 28 earned", and every medal with its name and either the date earned or how to earn it.

@@ "$('badges').addEventListener"
Tapping a medal shows it large.

@@ badgeQueue
**`showBadges(list, fresh)`** queues medals to show one after another; **`nextBadge()`** shows the next: "Achievement unlocked" with petals ([[celebrate]]) and **Thanks be to God** for a new one; just **Close** for one tapped on the card.

@@ "$('badgeOk')"
