---
title: Icon rows and the finish box
summary: Each section's row of icons, and the box at the end: finish at the grave or from home, then add photos or pray again.
shots: 390-light-6-prayers-finish
---
@@ ^
**`hmRose(i, cls, seq)`**: one icon as a button, with a spoken label ("Eternal Rest, prayed").

@@ hmRowInner
**`hmRowInner(key)`**: the icons of a section: said ones filled (`on`), all gold when the section is complete.

@@ hmRow
**`hmRow(key)`**: the row, with a spoken count ("Prayers said: 2 / 3").

@@ doneBox
**`doneBox(base)`**: the box at the end of the prayers.

- **Already recorded today**: "Prayers offered", where it was counted, **Take a photo of this visit** (for a grave visit; it shows the photo count once there are some) and **Pray again**.
- **Not yet**: "Finish these prayers", with two buttons, **At Rose's grave** (or **At the cemetery** for all the faithful departed) and **From home**. They're greyed out until every icon is lit.

@@ bindDone
**`bindDone()`** wires those buttons. **Pray again** clears this person's progress for today and scrolls to the top; the visit already recorded stays.

@@ finishPrayers
**`finishPrayers(kind)`** records the prayers as a grave visit or prayers from home, in the language used, links the record to today's progress (`rec`), and lets gold light fall ([[celebrateLight]]).

@@ checkDone
**`checkDone()`** runs after every tap. If a prayer is taken back after finishing, the finish is undone: the record is removed, unless photos or a note have been added to it, in which case it's kept and only unlinked. Then the box is redrawn.
