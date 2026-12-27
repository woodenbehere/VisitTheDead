---
title: Your Loved Ones
summary: The list of loved ones with photo, dates, cemetery and last visit, and the share and add-from-file links.
shots: 390-light-2-home-sample
---
@@ ^
**`thumbHtml(l)`**: the small picture beside a name: the headstone photo (filled in later by [[hydrate]]), or the headstone icon.

@@ unbackedPhotos
**`unbackedPhotos()`**: how many photos are newer than the last backup (all of them, if there's never been one). Visit photos carry the time they were added; headstone photos have `photoAt` since v20. A headstone photo without it existed before the first backup made with v20, which included it, so it counts as backed up. [[app/1300-backup-and-restore.js|Save a backup]] records the time in `visitdead-data-backup-at`.

@@ drawLoved
**`drawLoved()`** lists everyone A to Z. To show each person's last visit and count without searching all the visits once per person, it first sorts the visits once and files them by person (`idx`).

Each row shows the name and a **Pinned** / **No pin** flag, the relationship and years, the cemetery and plot, and "Last visit 3 weeks ago · 12 visits" (or "Not visited yet"). Tapping a row opens the loved one's page ([[openLo]]).

With nobody added yet, the card explains what the app is for instead.

@@ drawLoved / insertAdjacentHTML
Under the list, when any photos aren't in a backup yet, a note says how many, and that photos are kept only on this phone, with a **Save a backup** button. Then **Share loved ones with family** (when there's someone to share; [[openShareLoved]]) and **Add from a family file**, which opens the file picker for [[sharing/1210-add-from-family-file.js|a family file]]. **+ Add** opens [[openEdit]] for a new person.
