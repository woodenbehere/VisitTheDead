---
title: Pop-ups and sheets
summary: Sheets that slide up, their headers, the prayers' sections and text, dialogs, lists, the finish box, falling petals, toasts and the text-size buttons.
shots: 390-light-9-edit-visit
---
@@ ^
**`.overlay`**: the dimmed layer over the page, holding a **`.sheet`** that rises from the bottom on a phone and sits in the middle on a wide screen, scrolling on its own.

@@ "details {"
**The prayers' sections**: each a `<details>` whose `summary` shows the section's number in a circle and a chevron that turns when open. **`.prayer`**: the prayer text, with red-brown rubrics (`.rub`) and small headings.

@@ ".dialog {"
**`.dialog`**: the confirm box and other small pop-ups. **`.r-list`**: the lists in pop-ups (a calendar day's visits). **`.done-box`**: the finish box at the end of the prayers.

@@ ".petal-fall {"
**`.petal-fall`**: the petals of a celebration, falling and turning (`fall`). **`.toast`**: the short message at the bottom; `.top` puts it at the top over an open sheet, and taps always pass through it (`pointer-events: none`). **`.fs-ctl`**: the **a A** text-size buttons.

