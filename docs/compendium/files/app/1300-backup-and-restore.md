---
title: Backup and restore
summary: Saving everything, photos included, to one file, and restoring it after asking.
---
@@ ^
**Save a backup**: the whole `state` and every photo from the photo store ([[PH]]), as `{ app: 'visit-the-dead', state, photos }`, named `visit-the-dead-backup-2026-12-24.json`.

The file is built a photo at a time: each photo is turned into text ([[blobToData]]) and added to a growing `Blob`, so a long album never has to sit in memory as one enormous string, which could fail on an older phone. Every 25 photos a toast shows the progress, and at the end it says the size ("12.4 MB, 210 photos"). A photo that can't be read is left out rather than stopping the backup. The time is recorded (`visitdead-data-backup-at`), which clears the "not in a backup yet" note on the home page ([[unbackedPhotos]]).

@@ "$('importBtn')"

@@ "$('importFile')"
**Restore a backup**:

- a family file is sent to **Add from a family file** instead ([[openImpLoved]]);
- anything that isn't a backup says so;
- otherwise a [[confirmBox]] says what will be replaced and how many loved ones and visits the backup has. Only after **Restore** are the photos cleared and replaced, the state replaced (filled out with [[blankState]], so an older backup missing a newer field still works), and achievements rechecked without announcing.
