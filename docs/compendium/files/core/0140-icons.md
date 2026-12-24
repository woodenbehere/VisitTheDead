---
title: The prayer icons
summary: Every prayer's icon as SVG text, the rose for the Hail Mary, and helpers that wrap them.
shots: 390-light-5-prayers
---
Each prayer in the prayers sheet has an icon in its row, and the same drawings appear on the Today card and the medals. They're SVG drawn on a 52 × 52 grid centred on 0,0, kept as text so they can be dropped into HTML. Three classes do the colouring, set in [[src/css/0210-icons.css]] and the prayers sheet's styles: **`hp-o`** (the outer shape), **`hp-i`** (an inner part) and **`hp-c`** (a line). Unsaid, they're outlines; said, they fill violet; when a row is complete they turn gold.

@@ ^
**`roseIcon()`**: the Hail Mary rose, the same drawing as in Rose Garden of Mary: five outer petals turned 72° apart, five inner ones turned half a step (36°) further, and a curl in the middle.

@@ HEART
**`HEART`**: one heart, as a path, reused for the parents' prayer (two hearts), the Holy Family (three hearts) and a medal.

@@ GRAVE_ICON
**`GRAVE_ICON`**: a headstone with a cross, standing on the ground. It's this app's mark: loved ones without a photo, the "For all the faithful departed" prayer, the medals.

@@ ALL_ICON
**`ALL_ICON`**: three headstones together, for **All Souls** (praying for all the faithful departed).

@@ DOVE
**`DOVE`**: a dove with its wing raised, for "May they rest in peace".

@@ CANDLE
**`CANDLE`**: a lit candle, for **Eternal Rest**. The Today card shows one per visit or prayer today.

@@ DEC_ICON
**`DEC_ICON`**: the icon for each kind of prayer, by its two-letter code. The codes are the ones [[seqFor]] lists:

| Code | Prayer | Icon |
|---|---|---|
| `sc`, `sx` | Sign of the Cross (opening, closing) | A cross in a circle |
| `er`, `rq` | Eternal Rest | Candle |
| `cl` | The prayer for this person (or for all the faithful departed) | Lily |
| `dp` | Out of the Depths (Psalm 129/130) | Lyre |
| `sr` | The reading | Open book |
| `of` | Our Father | Praying hands |
| `hm` | Hail Mary | Rose |
| `sg` | Prayer of St. Gertrude | Chalice with a drop |
| `pa` | Prayer for my father / mother | Two hearts |
| `fd` | For all the faithful departed | Headstone |
| `hq` | Hail, Holy Queen | Crown |
| `rp` | May they rest in peace | Dove |
| `jm` | Jesus, Mary, and Joseph | Three hearts |

The three hearts use `vector-effect="non-scaling-stroke"` so their outline stays the same width though they're drawn at 60%.

@@ "DEC_ICON.hm"
The rose is added after the table because it's made by a function. **`decIcon(kind)`** looks up an icon.

@@ STAR_PTS
**`STAR_PTS`** is a five-pointed star; **`starSvg`** wraps it for the gold star on calendar days with a reflection. **`icoSvg(inner, cls)`** wraps any icon in an `<svg class="ico">`; the Today card uses it for its row of candles.
