---
title: The settings buttons
summary: The reading menu, text size, the Bible, V. | R., and English | Latin.
---
@@ ^
**Today's reading** menu: choosing another reading keeps it for today and redraws in place.

@@ FS_STEPS
**Text size**: six steps, from 85% to 175%. The chosen step is remembered and applied as `--ps`, which the prayer text's size is multiplied by.

@@ fsIdx

@@ "try {"

@@ applyFs
**`applyFs()`** applies it, and greys out **a** or **A** at the ends.

@@ stepFs
**`stepFs(d)`** goes one step smaller or larger.

@@ "$('bibleBtn').addEventListener"
**DR | WEB**: switch Bible, remember it, redraw in place, and say which.

@@ "applyBible();"

@@ "$('roleBtn').addEventListener"
**V. | R.** ([[setRole]]).

@@ "applyRole();"

@@ "$('fsDown')"

@@ "$('fsUp')"

@@ "applyFs();"

@@ "$('langBtn')"
**English | Latin**: switch, remember, redraw in place.
