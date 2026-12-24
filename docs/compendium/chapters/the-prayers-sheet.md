---
title: The prayers sheet
summary: The four sections, the rows of icons, the next-prayer box, the candles in the header, finishing at the grave or from home, and gold for what's done.
shots: 390-light-5-prayers 390-light-6-prayers-finish
---
The prayers open in a sheet over the page ([[openPrayers]]), for one loved one or for all the faithful departed.

!shot 390-light-5-prayers | Two prayers said for a made-up loved one

## Four sections

| Section | Prayers |
|---|---|
| 1 · At the Grave | Sign of the Cross, Eternal Rest, the prayer for this person |
| 2 · Psalm and Scripture | Out of the Depths, today's reading |
| 3 · Prayers for the Holy Souls | Our Father, Hail Mary, Eternal Rest, St. Gertrude, *for my father/mother*, For all the faithful departed |
| 4 · Closing Prayers | Hail, Holy Queen; May they rest in peace; Sign of the Cross; Jesus, Mary, and Joseph |

[[seqFor]] gives each section's prayers as short icon codes. The prayer for a father or mother appears only when the loved one's relationship is Father or Mother:

```try
id: seqfor
title: Which prayers, for whom
kind: rules
show: seqFor, isParent
pull: lovedById, DEC_ICON, icoSvg
cut: state
ideas: Give the parents' prayer to a grandmother too: in isParent, change `'Mother'` to `'Grandmother'` and see Rose's count change (the app's prayer itself says "my mother", so it would need its own text) | Add a second reading to section 2: add `'sr'` again after `'sr'`
---
var state = { loved: [ { id: 'r', name: 'Rose Example', relation: 'Grandmother' }, { id: 't', name: 'Thomas Sample', relation: 'Father' } ] };
const who = [['r', 'Rose (Grandmother)'], ['t', 'Thomas (Father)'], ['all', 'All the faithful departed']];
table(who.map(([id, w]) => { const n = [1, 2, 3, 4].map(k => seqFor(`p:${id}:${k}`).length); return [w, n.join(' + '), n.reduce((a, b) => a + b)]; }), ['Praying for', 'Prayers per section', 'In all']);
const row = seqFor('p:t:3').map((c, i) => `<g transform="translate(${30 + i * 56},28)">${DEC_ICON[c]}</g>`).join('');
svg(`<svg viewBox="0 0 340 58" width="340">${row}</svg>`, { caption: 'Section 3 for a father: Our Father, Hail Mary, Eternal Rest, St. Gertrude, for my father, for all the faithful' });
```

## Icons, the next prayer, and progress

Each section has a **row of icons**, one per prayer ([[hmRow]]). Below the section you're on sits the **next-prayer box**, with the prayer's name and its words ([[updateNext]]). Tapping the next icon, or swiping the box, says that prayer: its icon lights violet, the box moves on, and when a section is complete its icons turn gold, it closes and the next opens with its top just under the header ([[setBeads]], [[alignNext]]).

Progress is saved on every step, per person and per day ([[hmState]]), so closing the sheet loses nothing. Praying for Rose doesn't fill in Joseph's icons.

## The candles

The header has one small candle per prayer, 14 or 15, in four groups ([[drawMeter]]). Each said prayer lights its candle; when every prayer is said, they all turn gold. The drawing is sized to the space the header leaves, so the candles spread out on a wide screen and pack closer on a narrow one.

## Finishing

At the end, two buttons: **At Rose's grave** (or **At the cemetery**) and **From home**. They stay greyed until every prayer is said. Either one records a visit ([[finishPrayers]]) in the language used, and gold light falls. The box then offers **Take a photo of this visit** and **Pray again**.

!shot 390-light-6-prayers-finish | Every prayer said: finish at the grave or from home

Taking a prayer back after finishing undoes the finish, unless photos or a note have been added, in which case the visit is kept ([[checkDone]]).
