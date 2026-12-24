---
title: Opening the prayers and picking up where you left off
summary: Redrawing without losing your place, opening the prayers for someone, and going straight back to the next prayer.
---
@@ ^
**`redrawKeepingPlace()`** redraws the sheet (after switching language or Bible) keeping which sections were open and how far it was scrolled.

@@ openPrayers
**`openPrayers(ctx)`** opens the prayers for a loved one (or all the faithful departed), drawn from the top, then [[resumePlace]].

@@ resumePlace
**`resumePlace()`** takes you straight back to your place. The chapter [[resume-swipe-controller|Picking up, swiping and the game controller]] explains it.

| Today | Opens at |
|---|---|
| Not started | The top, every section closed |
| In progress | The section with the next prayer, opened, its top 4 px under the header |
| Every prayer said, not finished | The finish buttons |
| Already finished | The top |

It jumps rather than scrolling smoothly, and grows the spacer at the end when the section is near the bottom, recomputing up to three times because the spacer changes the height it's measured against.

@@ "$('prayClose')"
**×** closes the settings and the sheet. Progress is already saved, so nothing is lost.
