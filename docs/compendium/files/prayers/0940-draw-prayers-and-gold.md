---
title: Drawing the prayers sheet
summary: The title, who's prayed for, the indulgence note, the four sections, the finish box; and gold for finished sections.
shots: 390-light-5-prayers
---
@@ ^
**`drawPrayers()`** draws the whole sheet: the title ("Prayers for Rose Example"), the language and Bible settings, a **Praying for** box with the headstone (or three headstones for all the faithful) and the years, the indulgence note on the octave days and All Souls, a short line on how to pray, and the four sections, each a `<details>` that opens and closes. Section 2 has the **Today's reading** menu above its row. At the end come the finish box and an empty spacer (see [[alignNext]]).

@@ secState
**Gold for finished sections**: a section turns gold when its row is complete. Opening a later section yourself also turns the earlier ones gold, for when the earlier prayers were said from memory. **`secState`** remembers that, per person, for today.

@@ "try {"

@@ secDone
**`secDone()`**: today's gold sections for this person.

@@ clearSecGold
**`clearSecGold(k)`**: forget them (Pray again, a deleted visit).

@@ applySecDone
**`applySecDone()`** sets the gold class on each section.

@@ "$('prayBody').addEventListener('click', e => {"
Opening section 3 (by tapping its heading) turns sections 1 and 2 gold.
