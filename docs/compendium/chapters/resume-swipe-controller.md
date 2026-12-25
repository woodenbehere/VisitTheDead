---
title: Picking up, swiping and the game controller
summary: Going straight back to the next prayer, swiping the next-prayer box, and praying with a game controller.
---
Three ways the prayers sheet saves you from hunting for your place.

## Picking up where you left off

Reopening the prayers jumps straight to where you were ([[resumePlace]]), the same way as in Rose Garden of Mary:

| Today, for this person | Opens at |
|---|---|
| Not started | The top, every section closed |
| Part way | The section with the next prayer, open, its top just under the header |
| Every prayer said, not finished | The finish buttons |
| Already finished | The top |

It jumps rather than scrolls, so there's no long slide down the page. When the section is near the end of the sheet, an empty spacer below it grows so it can still come to the top; because the spacer changes the height being measured, it recomputes up to three times.

## Swiping

The next-prayer box can be swiped ([[prayers/0980-swipe.js]]): **left** for the next prayer, **right** to go back one. After 8 px of movement the direction is decided: mostly sideways is a swipe (the box follows your finger and fades), mostly up or down is an ordinary scroll and left alone. Letting go after 50 px or more steps one prayer ([[stepBead]]). The listeners are "passive", so scrolling is never held up waiting for them.

## A game controller

Added by another chat (v7 to v10), so a DualSense or any standard controller can be held while praying, as in Rose Garden of Mary ([[prayers/0990-game-controller.js]]):

| Button | Does |
|---|---|
| ✕, or D-pad → | Next prayer (like a swipe left); closes an achievement card |
| ○, or D-pad ← | Back one prayer |
| △ | At the end: chooses **From home** |
| Right stick, or holding D-pad ↑ ↓ | Scrolls whatever is too long for the screen |

It only acts with the prayers sheet on top, never while typing, and browsers only report a controller after its first button press. Some phones also turn a controller's buttons into key presses or clicks; presses within a quarter of a second of each other are counted once.

At the very end, finishing takes two presses, so one stray press can't record a visit ([[padStep]]): ✕ chooses **At the grave** (outlined in gold, and a toast says what's next) and ✕ again presses it; △ chooses **From home** instead; ○ un-chooses.
