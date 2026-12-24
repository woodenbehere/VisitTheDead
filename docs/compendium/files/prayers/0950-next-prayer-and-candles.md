---
title: The next-prayer box and the candles
summary: The box under the section you're on, showing the next prayer, and the candles in the header, one per prayer.
shots: 390-light-5-prayers
---
@@ ^
**`updateNext()`**: finds the first section with a prayer left and puts the **next-prayer box** under its icons: "Next · Prayer for Rose", the prayer's text, and a hint that it can be swiped. Other sections' boxes are emptied. Then the candles are redrawn.

@@ drawMeter
**`drawMeter()`**: the candles in the header, one per prayer (14, or 15 for a parent), in four groups with a little space between sections. Each candle is a wax body on a gold holder with a wick; a said prayer's candle has a lit flame with a soft glow, and when every prayer is said they all turn gold. The drawing is sized to the space the header leaves, so the candles spread across a wide screen and pack closer on a narrow one. The chapter [[the-prayers-sheet|The prayers sheet]] shows them.

@@ "if (window.ResizeObserver)"
Redraw the candles whenever their space changes size (turning the phone, unfolding it).
