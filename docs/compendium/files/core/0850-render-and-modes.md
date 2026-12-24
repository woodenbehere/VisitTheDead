---
title: Modes and render()
summary: Loved Ones or Map, remembered between visits, and render(), which redraws the screen.
---
The app has two views, chosen with the switch under the title. The chapter [[drawing-the-screen|Drawing the screen]] explains the approach: change `state`, then redraw.

@@ ^
**`mode`** is `loved` or `map`, remembered on the phone, so the app opens on the view you last used.

@@ setMode
**`setMode(m)`** switches, saves the choice, redraws, and scrolls to the top. The two buttons below call it.

@@ render
**`render()`** draws the current view. The page's `data-mode` attribute shows or hides the cards for each view (CSS: `.only-loved`, `.only-map`). In **Loved Ones** it works out [[stats]] once and passes them to the Today card, the stats and the calendar, and redraws the loved ones list; in **Map** it draws the map and the nearest list ([[drawMainMap]]). Achievements show in both.

It's called after nearly every change: a visit marked, a loved one saved, a reflection written, a new day. Drawing a few cards is quick, so there's no need to work out which part changed.
