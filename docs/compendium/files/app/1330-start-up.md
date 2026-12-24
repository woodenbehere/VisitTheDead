---
title: Starting up
summary: Relocking after time away, redrawing on a new day, then drawing the app, the PIN screen and the offline worker. Runs last.
---
This file runs last because it calls functions from every other file.

@@ ^
**`hiddenAt`**: when the app went into the background. **`shownDay`**: the day on screen.

@@ "document.addEventListener('visibilitychange', () => {"
Coming back to the app: if the day has changed, redraw (today's card, the calendar on this month); if it was away more than 2 minutes and a PIN is set, lock.

@@ "setInterval(() => {"
Every minute, check for midnight while the app stays open.

@@ "evalBadges(false);"
Bring achievements up to date silently (in case of a new version with new achievements).

@@ "render();"

@@ "if (pinRec || REQUIRE_PIN) lock();"
Show the PIN screen, or remove the `no-pin` class that hid the page until now (the head of the page sets it, so the app never flashes before the PIN screen).

@@ "$('noJsNote').hidden = true;"
Hide the note shown to browsers that don't run the script.

@@ "if ('serviceWorker' in navigator"
Register the offline worker ([[sw.js]]), only on the web; a standalone copy opened from a file can't use one.

@@ "try {"
Ask the browser to keep this app's storage even when space runs low.

@@ "setTimeout(migratePhotos, 1500);"
Move photos saved the old way to the new form ([[migratePhotos]]), after the app has drawn.
