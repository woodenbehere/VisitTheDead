---
title: Reflections
summary: A short reflection written for a day, shown as a gold star on the calendar.
---
A few lines for a day: a memory, something you told them. Opened from the Today card or a calendar day.

@@ ^
**`reflCtx`** says which day, and which pop-up to go back to afterwards. **`reflDelArmed`** is set by the first tap on **Delete reflection**.

@@ openRefl
**`openRefl(c)`** opens the box for a day, with the saved text if there is some, and puts the cursor in it.

@@ reflBack
**`reflBack()`**: if the box was opened from a calendar day, that day's pop-up comes back (redrawn, so the new star shows).

@@ "$('reflCancel')"
**Cancel** closes without saving.

@@ "$('reflSave')"
**Save reflection** keeps the text (an empty text removes the reflection), redraws, and checks the reflection achievements.

@@ "$('reflDelete')"
**Delete reflection** takes two taps: the first changes the label to "Tap again to delete this reflection", the second deletes. A lighter safeguard than the confirm box, for something small and easy to rewrite.
