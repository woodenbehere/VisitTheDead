---
title: Pop-ups, the toast, petals and light
summary: Showing and hiding pop-ups, tapping outside or pressing Escape, the short message at the bottom, and the celebrations.
---
@@ ^
**`show(id)`** and **`hide(id)`** open and close a pop-up by its id (they set `hidden`).

@@ "document.querySelectorAll('.overlay')"
**Tapping outside** a pop-up (on its dark backdrop) closes it. Five need more than hiding:

- an achievement: forget any others still queued;
- **Find the grave**: stop following the GPS and compass ([[closeFind]]);
- **Edit a loved one**: stop pinning and go back to their page ([[closeEdit]]);
- **Edit this visit**: save the note and changes ([[closeMem]]);
- **the confirm box**: the same as **Cancel**, so the screen you came from comes back (closing Edit this visit to ask "Delete this visit?" would otherwise leave nothing on screen).

@@ "document.addEventListener('keydown', e => {"
**Escape** (on a keyboard, or a phone's keyboard Back on some) closes the top pop-up: the list is in order from the one that sits on top, an achievement first, then the confirm box. Like a backdrop tap, Escape on the confirm box is **Cancel**, on Edit this visit it saves ([[closeMem]]), and on Edit a loved one it goes back to their page ([[closeEdit]]). It also closes the prayer settings and stops the GPS on the find screen.

@@ toastT
**`toast(msg)`**: the short message at the bottom of the screen ("Visit marked…"). It's made the first time it's needed, marked `role="status"` so screen readers announce it, and fades after 3.2 seconds. A new message replaces the old one at once. Over an open sheet it moves to the top (class `top`), clear of the sheet's buttons at the bottom, and taps always pass through it to whatever is underneath.

@@ fall
**`fall(n, cls, colors)`** drops `n` small pieces from the top of the screen, each at a random place, drift, spin, speed and delay, and removes them after 8 seconds. Skipped if the phone asks for less motion.

@@ celebrate
**`celebrate()`**: violet, light violet and gold petals for a new achievement.

@@ celebrateLight
**`celebrateLight()`**: small falling points of gold light when the prayers are finished (styled in [[src/css/0320-photos-notes-and-sheets.css]]).
