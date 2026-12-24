---
title: No PIN screen flash
summary: Keeping the PIN screen hidden from the first moment when no PIN is set.
---
@@ ^
The page starts locked (`body.locked`), so the PIN screen can't be skipped by a slow phone. A script in the page's head adds `no-pin` when no PIN is saved, before anything is drawn; these two rules then hide the PIN screen and un-blur the page, so nothing flashes. The start-up code removes the class once it has decided ([[pin-and-offline|The PIN, installing and working offline]]).

