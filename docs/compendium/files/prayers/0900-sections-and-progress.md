---
title: Sections and progress
summary: Who the prayers are for, the language, the four sections and their prayers, and today's progress through them.
---
@@ ^
**`prayCtx`**: who the prayers are for: a loved one's id, or `null` for all the faithful departed.

@@ lang
**`lang`**: `en` or `la`, remembered.

@@ T
**`T(en, la)`** picks the English or Latin of a label.

@@ SECTIONS
**`SECTIONS`**: the four sections' names in both languages: At the Grave (*Ad sepulcrum*), Psalm and Scripture (*Psalmus et Scriptura*), Prayers for the Holy Souls (*Preces pro animabus*), Closing Prayers (*Orationes conclusivae*).

@@ isParent
**`isParent(l)`**: Father or Mother.

@@ lovedOfKey
**`lovedOfKey(key)`**: the loved one a progress key belongs to (keys look like `p:<id>:3`).

@@ seqFor
**`seqFor(key)`**: the prayers in a section, as icon codes ([[DEC_ICON]]):

| Section | Prayers |
|---|---|
| 1 At the Grave | Sign of the Cross, Eternal Rest, the prayer for this person |
| 2 Psalm and Scripture | Out of the Depths, the reading |
| 3 Holy Souls | Our Father, Hail Mary, Eternal Rest, St. Gertrude, *the prayer for my father / mother* (only for a parent), For all the faithful departed |
| 4 Closing | Hail, Holy Queen, May they rest in peace, Sign of the Cross, Jesus, Mary, and Joseph |

That's 14 prayers, or 15 for a parent. In section 3, Eternal Rest stands where the Glory Be would be in other devotions, as is traditional in prayers for the dead. The chapter [[the-prayers-sheet|The prayers sheet]] has a live example.

@@ rowBase
**`rowBase()`**: the start of this person's progress keys: `p:<id>:` or `p:all:`. Each person has their own progress, so praying for Rose doesn't fill in Joseph's icons.

@@ hmState
**`hmState`**: today's progress, saved on every tap and swipe:

- `c`: how many prayers of each section are said (`{ 'p:s1:1': 2, … }`);
- `rec`: for finished prayers, the visit they were recorded as;
- `day`: the date, so a new day starts afresh.

@@ hmCounts
**`hmCounts()`**: the counts, cleared first if the saved ones are from another day.

@@ hmSave
**`hmSave()`** saves the progress.

@@ rowFull
**`rowFull(key)`**: every prayer in a section said. **`isComplete(base)`**: all four.

@@ isComplete

@@ resetPrayerProgress
**`resetPrayerProgress(base)`**: clears a person's progress (when their finished visit is deleted), and redraws the sheet if it's open, keeping your place.
