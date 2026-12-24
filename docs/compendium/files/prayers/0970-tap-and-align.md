---
title: Tapping icons and keeping your place
summary: Tapping an icon, updating a section, and keeping the next prayer at the top of the sheet.
---
@@ ^
**Tapping an icon**: the newest lit icon takes it back; any other lights the next one. You can't skip ahead: tapping the last icon of a row still lights just the next.

@@ setBeads
**`setBeads(row, nc)`** sets how many prayers of a section are said, saves, redraws the row, the gold and the next-prayer box, and gives a little pop to the newly lit icon (all of them, in a ripple, when the section completes). A toast says "At the Grave complete", or that all are said. Then [[checkDone]] and [[alignNext]].

@@ viaSwipe
**`viaSwipe`**: true while a swipe or the controller is moving.

@@ alignNext
**`alignNext(fromKey, finished, wasSec)`** keeps the next prayer in view:

- **Moving to another section**: close the finished one (after a short pause, so the gold can be seen) and open the next, with its top just under the header.
- **Within a section**: scroll only if the next-prayer box has gone off screen, or after a swipe.

The empty spacer at the end of the sheet grows when needed, so even the last section can come up to the top.
