---
title: The code map
summary: Writes CODEMAP.md (every file and every name, with links) and the linter's list of names.
---
@@ ^
Reads every script file with **acorn**, a JavaScript parser, and notes each file's title (the first line of its opening comment) and every name declared at its top level.

@@ "const byFolder"
Then writes **CODEMAP.md**: how the code is laid out, a table per folder (file, lines, what it is, with a line about each folder from `tools/folders.json`), the stylesheets, and every name A to Z with a link to its line (`file#L12`, which VS Code and GitHub both open at that line). And **`tools/globals.json`**, the list of every top-level name, which the linter reads so it knows names from other files are defined.
