---
title: The game controller
summary: A PlayStation DualSense or any standard controller: ✕ for the next prayer, Circle back, the D-pad, and the right stick to scroll.
---
Added by another chat (v7–v10) for praying with a controller in hand, the same as in Rose Garden of Mary. The chapter [[resume-swipe-controller|Picking up, swiping and the game controller]] has the button table.

@@ ^
**`padStep(dir)`**: a controller step is the same as a swipe ([[stepBead]]). When every prayer is said, a forward press looks for a `#finishBtn` to press. This app has no such button (it has **At the grave** and **From home**), so at the end ✕ does nothing. See [Optimizations & corrections](#/issues).

@@ "(() => {"
Everything else is wrapped in a function that runs once, so its variables stay private. Without `getGamepads` (old browsers) it stops at once.

- **Buttons**: ✕ (0) or D-pad → (15) is next; ○ (1) or D-pad ← (14) is back. Presses within 250 ms of each other count once.
- **Double counting**: some phones also turn a controller's buttons into Enter or arrow keys, or into clicks. The two listeners at the top drop those when a controller press has just happened, and the poll ignores controller presses that come just after a key.

@@ "function act(dir)"
**`act(dir)`** finds what's on top of the screen (the element in the middle). Only with the prayers sheet on top does a press step the prayers; with an achievement on top, ✕ closes it. Nothing happens while typing in a box, or when the page is hidden.

@@ "const canScroll = n => {"
**The right stick scrolls** whatever is too long for the screen under its middle: a long prayer, then the open sheet, then the page; never the PIN screen. A small dead zone (22%) ignores drift; past it the speed grows with the square of the tilt, up to about 1,500 px a second. Holding D-pad ↑ or ↓ scrolls too.

@@ "function poll()"
**`poll()`** runs every frame while a controller is connected: it reads every pad, finds the buttons newly pressed since last frame, fires next or back, and scrolls.

@@ "addEventListener('gamepadconnected'"
Browsers only report a controller after its first button press. Then a toast says "Controller ready. Press ✕ for the next prayer" and polling starts.
