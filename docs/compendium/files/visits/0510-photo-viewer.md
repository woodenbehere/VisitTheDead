---
title: The photo viewer
summary: A photo full screen, with whose it is and when, and Delete.
---
@@ ^
**`viewK`** is the photo on show; **`viewDelArmed`** is set by the first tap on **Delete**.

@@ photoInfo
**`photoInfo(k)`** finds where a photo belongs: a headstone (`h:`) or a visit (`v:`), and makes the caption: "Rose Example · headstone", or who the visit was for and the visit's date, with "added Dec 23" when the photo was added on another day.

@@ openPhoto
**`openPhoto(k)`** shows it on a dark backdrop. A photo that can't be read gives "That photo is missing from this phone" instead of an empty viewer.

@@ "$('viewClose')"

@@ "$('viewDel')"
**Delete** takes two taps ("Tap again to delete"). It removes the photo from the visit (or clears the loved one's headstone photo), deletes the stored bytes, and updates every screen showing it.
