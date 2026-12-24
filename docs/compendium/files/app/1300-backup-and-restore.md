---
title: Backup and restore
summary: Saving everything, photos included, to one file, and restoring it after asking.
---
@@ ^
**Save a backup**: every photo from the photo store ([[PH]]) is turned into text ([[blobToData]]) and saved with the whole `state` as `{ app: 'visit-the-dead', state, photos }`, named `visit-the-dead-backup-2026-12-24.json`. A photo that can't be read is left out rather than stopping the backup.

@@ "$('importBtn')"

@@ "$('importFile')"
**Restore a backup**:

- a family file is sent to **Add from a family file** instead ([[openImpLoved]]);
- anything that isn't a backup says so;
- otherwise a [[confirmBox]] says what will be replaced and how many loved ones and visits the backup has. Only after **Restore** are the photos cleared and replaced, the state replaced (filled out with [[blankState]], so an older backup missing a newer field still works), and achievements rechecked without announcing.
