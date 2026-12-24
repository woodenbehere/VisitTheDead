---
title: Swiping the next-prayer box
summary: Swipe left for the next prayer, right to go back.
---
@@ ^
**`swipe`**: the swipe in progress: the box, where the finger started, how far it's moved, and whether it's sideways.

@@ "'touchstart'"
A one-finger touch on the next-prayer box starts a swipe. The listeners are `passive`, so scrolling is never held up.

@@ "'touchmove'"
After 8 px the direction is decided: mostly sideways is a swipe (the box follows at half the finger's distance and fades), mostly up or down is a scroll and is left alone.

@@ endSwipe
**`endSwipe()`**: the box springs back; a sideways move of 50 px or more steps one prayer: left forward, right back ([[stepBead]]).

@@ "'touchend'"

@@ "'touchcancel'"
A cancelled touch (a call coming in) puts the box back without stepping.
