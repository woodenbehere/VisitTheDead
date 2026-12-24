---
title: Linter settings
summary: What ESLint checks, and how it knows every file shares one scope.
---
@@ ^
Every script file runs in one shared scope, so a name defined at the top of any file is defined everywhere. The linter is told so: it reads every top-level name from `tools/globals.json` (written by [[tools/codemap.mjs]]) and the browser's own names (`document`, `localStorage`, …) from `tools/browser-globals.json`.

The rules are the ones that catch real mistakes: a name used but never defined (`no-undef`, usually a typo), duplicate keys in an object, duplicate `case`s, comparing with `NaN`, a mistyped `typeof`. Matters of style are left to Prettier.
