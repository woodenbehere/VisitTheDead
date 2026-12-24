---
title: Settings and the saved data
summary: The version, the PIN setting, storage keys, small helpers, the relationships list, and loading state.
---
The first lines of the app proper: a few settings, three tiny helpers used everywhere, and loading what's saved on the phone into `state`.

@@ ^
**`APP_VERSION`** is filled in by the build from `sw.js` (`@@VERSION@@` here becomes `17`), so the version lives in one place. See [[build-and-tools|The build and the tools]].

@@ REQUIRE_PIN
**`REQUIRE_PIN`** is `false`: the app opens straight away until someone chooses **Set a PIN**. The standalone copy made for JD flips it to `true` in [[tools/build.mjs]], so that copy asks for a PIN on first open.

@@ LS_KEY
The names things are saved under in the phone's `localStorage`: the data, the theme and the PIN. Other settings add a suffix to `LS_KEY` (`visitdead-data-lang`, `-mode`, `-layer`, `-rows`, …). Photos are kept elsewhere: see [[PH]].

@@ $
**`$(id)`** is shorthand for `document.getElementById`. It appears hundreds of times.

@@ esc
**`esc(s)`** makes text safe to put inside HTML: `&`, `<`, `>` and `"` become entities. Every name, note or cemetery the user typed goes through it before it's drawn, so a note containing `<b>` shows as text rather than turning bold (or worse).

@@ uidGen
**`uidGen()`** makes a short id that's unique enough for one phone: the time in base 36 plus five random characters, like `mjk2c7x1a9f3e`.

@@ RELATIONS
The relationships offered in **Add a loved one**, each with the usual **Pray for** setting (`m` = him, `f` = her, empty = leave as chosen). Picking "Grandmother" sets "Her" for you in the form (see `$('fRel').onchange` in [[graves/0720-add-or-edit.js]]). **Father** and **Mother** also add the prayer for deceased parents to the prayers (see [[seqFor]]).

@@ blankState
**`blankState()`** is what a new phone starts with: no loved ones, no visits, no reflections, no achievements. The shape is described in [[src/types/app.d.ts]].

@@ state
**`state`** holds everything saved. The `@type` comment above it only helps VS Code's autocomplete.

@@ "try {"
Loading: read the saved text, check it looks like this app's data (it has a `loved` list), and merge it over a blank state so any field added in a later version gets its default. If anything goes wrong (no storage, damaged text), the app simply starts empty rather than failing to open.
