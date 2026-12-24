---
title: Share loved ones with family
summary: File helpers, then the Share loved ones sheet that makes a file with just the people, no visits or prayers.
shots: 390-light-14-share
---
@@ ^
**`blobToData(b)`** turns a photo's bytes into a `data:` URL (text), so it can go inside a JSON file. On failure it gives `null` rather than an error.

@@ saveFile
**`saveFile(blob, name)`** downloads a file: a hidden link with `download` is clicked, then removed a moment later.

@@ LOVED_FIELDS
**`LOVED_FIELDS`**: what's shared about each person: name, man or woman, relation, dates, cemetery, plot, notes and the grave's pin. Not the id, the visits, the prayers or the reflections.

@@ openShareLoved
**`openShareLoved()`** lists everyone with a box to tick (all ticked to start), with their relation, years, cemetery and whether the grave is pinned.

@@ "$('shareLAll')"
**Select none / Select all**.

@@ "$('shareLClose')"

@@ "$('shareLGo')"
**Share**: builds `{ app: 'visit-the-dead-loved-ones', v: 1, shared, loved: [...] }`, with headstone photos if **Include headstone photos** is ticked. The file is named after the person (`Rose-Example-visit-the-dead.json`) or dated for several. On a phone that can share files, the share sheet opens with a line telling family what to do with it; otherwise it's downloaded. Cancelling the share sheet does nothing more.
