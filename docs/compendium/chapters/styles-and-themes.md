---
title: Colours, themes and layout
summary: The parchment, violet and gold palette in light and dark, the theme switch, and the layout on a folded and an unfolded phone.
shots: 390-light-2-home-sample 390-dark-2-home-sample 884-light-2-home-sample
---
## The palette

Every colour is a **CSS custom property** set once at the top of [[src/css/0010-layout-and-colours.css]]: the warm parchment `--bg`, `--paper` for cards, `--ink` for text, a set of violets, `--gold`, `--marian` blue for focus rings, and so on. The rest of the stylesheets only ever say `var(--rose)`, never a colour itself. That's what makes the dark theme possible: it sets the same names to different values.

The violets keep Rose Garden of Mary's names (`--rose`, `--rose-deep`, `--rose-light`, `--rose-soft`), since the layout came from it, but hold violet here, the Church's colour of mourning and hope in prayers for the dead. Gold is for what's finished: a completed section, a visit on the Today card, earned medals.

Three typefaces, from Google Fonts: **Cormorant Garamond** for headings, **EB Garamond** for the prayers, and **Jost** for buttons and labels. Without them, the stack falls back to Garamond, Georgia, then the phone's own.

## Light, dark and Auto

The theme button in the header cycles **Auto → Light → Dark** ([[applyTheme]]):

- **Auto** follows the phone's setting, through `@media (prefers-color-scheme: dark)`.
- **Light** or **Dark** sets `data-theme` on the page, and rules for `:root[data-theme='dark']` override the phone's choice either way.

CSS can't share one block between those two conditions, so the dark colours are written twice; a colour changed in one place must be changed in the other.

!shot 390-dark-2-home-sample | The home page in dark

## Folded and unfolded

On a phone the app is one column. From 760 pixels wide (the Fold unfolded, a tablet, a computer) it becomes **two columns**: Today, the loved ones and the stats on the left (or the map, in the Map view), the calendar and achievements on the right (or the nearest graves).

!shot 884-light-2-home-sample | Unfolded: two columns

Grids keep things even at any width. The calendar is seven equal columns; the Today card's tiles, the visit photos and the medals use `repeat(auto-fill, minmax(…, 1fr))`, which fits as many to a row as there's room for.

## Small touches

- The prayer text size is one number, `--ps`, multiplied into every font size in the prayers sheet, so the **a / A** buttons scale it all together ([[applyFs]]).
- Icons pop when lit, finished sections turn gold, and petals or gold light fall at the end. All motion is switched off for anyone who has asked their phone to **reduce motion** ([[src/css/0360-reduced-motion.css]]).
- `env(safe-area-inset-…)` keeps content clear of the iPhone's notch and home bar.
