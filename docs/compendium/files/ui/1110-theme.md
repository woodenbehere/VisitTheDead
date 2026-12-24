---
title: The theme
summary: Auto, Light or Dark, remembered on the phone.
---
@@ ^
The three choices, and the saved one (Auto when nothing is saved).

@@ "try {"
Read the saved choice.

@@ applyTheme
**`applyTheme()`**: **Auto** removes the page's `data-theme`, so the phone's own setting decides (CSS `prefers-color-scheme`); **Light** and **Dark** set it. The button shows the current choice.

@@ "$('themeBtn').onclick"
Each tap moves to the next choice and saves it.

@@ "applyTheme();"
Applied once at start-up.
