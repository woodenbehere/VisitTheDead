---
title: Edit this visit
summary: Fix a visit's date, where you prayed and for whom; keep photos and a note with it; delete it.
shots: 390-light-9-edit-visit
---
One screen for everything about a visit. It opens from **Edit** on a calendar day or a loved one's page, right after marking a grave visit, and from **Take a photo of this visit** after finishing the prayers.

@@ ^
**`memId`** is the visit being edited; **`memBack`** is the pop-up to return to (the calendar day).

@@ memKindV
**`memKindV`** and **`setMemKind`**: the **Visited the grave / Prayed from home** switch.

@@ "$('memKind').addEventListener"
Tapping either half sets it.

@@ openMem
**`openMem(id, back)`** fills the screen from the visit: its date (any past day allowed), kind, a **For whom** list with its people ticked, the photos and the note.

People who have since been removed from the app aren't in the list, but they're kept on the visit (`dataset.gone`), so editing an old visit doesn't silently drop them.

@@ memPhotoHtml
**`memPhotoHtml(p, cap)`**: a photo tile (filled in by [[hydrate]]), with a small caption.

@@ photoWhen
**`photoWhen(r, p)`**: a photo's caption. Taken on the day of the visit, it shows the time ("10:42 AM"); added on another day, it says so ("added Dec 23"), so a photo added at home a week later isn't mistaken for the visit's own day.

@@ drawMemGrid
**`drawMemGrid()`**: the visit's photos, each with its caption ([[photoWhen]]).

@@ addMemPhotos
**`addMemPhotos(files)`**: each photo is shrunk ([[shrink]]), stored under a new `v:` key ([[PH]]), and added to the visit with the time. A photo that can't be read is skipped with a message. Then the counts, the loved one's page and the photo achievements update.

@@ "$('memCamBtn')"
**Take a photo** opens the camera (`capture="environment"`, the back camera)…

@@ "$('memLibBtn')"
…and **Choose photos** opens the phone's photos, several at once.

@@ "$('memCam').onchange"
Both hand the chosen files to [[addMemPhotos]], then clear the input so the same photo could be chosen again.

@@ "$('memLib').onchange"

@@ closeMem
**`closeMem(quiet)`** saves the changes, checking first:

- the date must be a real day, not in the future;
- someone must be ticked.

If either fails, a toast explains and the screen stays open.

@@ closeMem / if (day !== r.day)
A **new date** keeps the visit's time of day, moves it to the new day, and points the calendar (and the day pop-up it came from) at the new date. Changes to the kind, the people or the note are saved too, and achievements are recounted, since a moved visit can earn or lose one (an anniversary visit, the octave).

@@ "$('memSave')"
**Save** and closing the screen both save. There's no Cancel: changes are kept, the same as the note always was.

@@ "$('memDel').onclick"
**Delete this visit** asks first (naming the visit and whether its photos and note go with it), then removes it ([[removeVisit]]) and returns to the calendar day if it came from one. **Keep it** returns to the edit screen.

@@ "$('memClose')"

@@ "$('memGrid').addEventListener"
Tapping a photo opens it full screen ([[openPhoto]]).
