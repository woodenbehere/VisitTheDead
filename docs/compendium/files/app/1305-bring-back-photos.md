---
title: Bring back missing photos
summary: Restoring only the photos that are missing, from a backup, without replacing anything else.
---
A safety net for photos. **Restore a backup** replaces everything; this takes only the photos that are missing on this phone, so visits marked since the backup, and photos added since, are kept.

@@ ^
**Bring back missing photos** (in the list of buttons under the cards) opens a backup file ([[readJson]]). Then:

1. It must be a full Visit the Dead backup with photos; a family file or anything else says so.
2. **Which photos are wanted**: headstones of loved ones marked as having one, and every photo a visit still lists. A photo you deleted on purpose isn't listed any more, so it never comes back.
3. For each wanted photo in the backup, if this phone can't read it whole ([[PH]]'s `has`), it's stored again (in pieces, like any photo).
4. Afterwards the screens are redrawn, a loved one's page and Edit this visit included, the missing-photo count is reset, and a toast says how many came back, or that nothing was missing.
