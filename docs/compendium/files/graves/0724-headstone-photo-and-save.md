---
title: The headstone photo and Save
summary: Adding, changing or removing the headstone photo, closing the form, and saving a loved one.
---
@@ ^
**Add a photo** opens the phone's camera or photos.

@@ "$('photoFile').onchange"
The chosen photo is shrunk ([[shrink]], to 1400 px) and shown in the form. It isn't stored until **Save**.

@@ editPhotoMissing
**`editPhotoMissing()`**: when the saved headstone photo can't be read, the form says so in red and the button reads **Add the photo again**.

@@ "$('photoDel')"
**Remove** marks the photo for removal (on Save).

@@ closeEdit
**`closeEdit()`** stops any GPS search, closes the form and goes back to the loved one's page (when editing someone).

@@ "$('editClose')"

@@ "$('editCancel')"

@@ "$('editSave').onclick"
**Save**:

1. A name is required.
2. A new person gets an id and a creation date.
3. Every field is copied from the form.
4. **The pin**: if it's new or has moved, the time is recorded (`pinnedAt`, used by the pinning achievements); removing the pin removes all of it.
5. **The photo**: a new one is stored under `h:` and the person marked as having one, with the time (`photoAt`, for the backup note, [[unbackedPhotos]]); a removed one is deleted.
6. Save, redraw the map's fit, check achievements, and open the person's page.
