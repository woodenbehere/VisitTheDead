---
title: Layout and colours
summary: The palette in light and dark, the page's one or two columns, the header and its buttons. Read this one first.
shots: 390-light-2-home-sample 390-dark-2-home-sample 884-light-2-home-sample
---
@@ ^
See [[styles-and-themes|Colours, themes and layout]].

**The palette.** Every colour is a custom property: parchment `--bg`, `--paper` for cards, `--ink` and `--muted` for text, `--line`, `--marian` blue (focus rings, links), four violets under the Rose Garden names `--rose`, `--rose-deep`, `--rose-light` and `--rose-soft` (this app's accent: the prayer icons, buttons, visit marks), `--glow`, the greys of an unlit icon (`--bud`, `--bud-edge`), `--sepal` green, four golds, the note colours, and the three typefaces.

**Dark.** The dark palette is written twice: once for a phone set to dark (unless the app is set to light), and once for the app set to dark ([[ui/1110-theme.js]]). CSS can't share one block between the two conditions, so a colour changed in one must be changed in the other.

@@ "body {"
**The layout**: one centred column up to 560 px; from 760 px wide (a tablet, an unfolded phone) two columns up to 1,040 px. The side padding respects a notch (`safe-area-inset`). `body[data-mode]` hides the other view's cards ([[setMode]]). Every focused control gets a blue ring.

@@ "header {"
**The header**: the small eyebrow, the title, and round buttons for the theme, Install and the lock.

