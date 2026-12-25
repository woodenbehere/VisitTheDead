---
title: The game controller
summary: A PlayStation DualSense or any standard controller: ✕ for the next prayer, Circle back, △ for From home at the end, the D-pad, and the right stick to scroll.
---
Added by another chat (v7–v10) for praying with a controller in hand, the same as in Rose Garden of Mary. v19 gave the end of the prayers its own two-press finish. The chapter [[resume-swipe-controller|Picking up, swiping and the game controller]] has the button table.

@@ ^
**`padStep(dir)`**: a controller step is the same as a swipe ([[stepBead]]): `1` forward, `-1` back. Once every prayer is said, the two finish buttons take over, in two presses so that one stray press can't record a visit:

| Press | At the end of the prayers |
|---|---|
| ✕ | Chooses **At the grave** (outlined in gold, with a toast saying what's next); ✕ again presses it |
| △ (`dir` 2) | Chooses **From home** instead; then ✕ presses it |
| ○ | Un-chooses; with nothing chosen, goes back a prayer as usual |

**`padPick`** remembers which button is chosen. It's forgotten whenever a prayer is stepped, so a choice can't linger.

@@ "(() => {"
Everything else is wrapped in a function that runs once, so its variables stay private. Without `getGamepads` (old browsers) it stops at once.

- **Buttons**: ✕ (0) or D-pad → (15) is next; ○ (1) or D-pad ← (14) is back; △ (3) chooses **From home** at the end. Presses within 250 ms of each other count once.
- **Double counting**: some phones also turn a controller's buttons into Enter or arrow keys, or into clicks. The two listeners at the top drop those when a controller press has just happened, and the poll ignores controller presses that come just after a key.

@@ "function act(dir)"
**`act(dir)`** finds what's on top of the screen (the element in the middle). Only with the prayers sheet on top does a press step the prayers; with an achievement on top, ✕ closes it (△ doesn't). Nothing happens while typing in a box, or when the page is hidden.

@@ "const canScroll = n => {"
**The right stick scrolls** whatever is too long for the screen under its middle: a long prayer, then the open sheet, then the page; never the PIN screen. A small dead zone (22%) ignores drift; past it the speed grows with the square of the tilt, up to about 1,500 px a second. Holding D-pad ↑ or ↓ scrolls too.

@@ "function poll()"
**`poll()`** runs every frame while a controller is connected: it reads every pad, finds the buttons newly pressed since last frame, fires next, back or △, and scrolls.

@@ "addEventListener('gamepadconnected'"
Browsers only report a controller after its first button press. Then a toast says "Controller ready. Press ✕ for the next prayer" and polling starts.
