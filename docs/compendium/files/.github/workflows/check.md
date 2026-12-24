---
title: The check on every push
summary: What GitHub runs each time the code is pushed.
---
@@ ^
On every push to `main`, GitHub starts a fresh Linux machine, installs Node and the tools, and runs, in order: the build check (is `index.html` up to date with `src/`?), the compendium check (is this book up to date, with no explanation out of date?), the linter, the smoke test (with the made-up sample graves: praying, Latin, visits, the map and walking to a grave), and every live example. The smoke test's screenshots are kept for two weeks, to look at if something failed. A failure shows as a red ✗ beside the commit.
