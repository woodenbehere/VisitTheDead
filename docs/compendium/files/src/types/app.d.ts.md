---
title: Types for the editor
summary: The shape of the saved data, so VS Code can autocomplete it.
---
@@ ^
TypeScript-style descriptions of the saved data: a `LovedOne`, a `VisitPhoto`, a `Visit`, a `Reflection`, and the whole `AppState`, each field with a comment (the date format, what `acc` measures, which photo key goes with what). Nothing runs from this file and the build ignores it. The comment `/** @type {AppState} */` above `state` tells VS Code to use them, so typing `state.` lists its fields, and hovering over one explains it. The chapter [[saved-data|The saved data]] walks through them.

Since v20 a loved one may also have `photoAt`, when the headstone photo was added, used for the "not in a backup yet" note.
