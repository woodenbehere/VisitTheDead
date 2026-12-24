---
title: package.json
summary: Shortcuts for the common commands, and the tools the project uses.
---
@@ ^
`npm run build`, `npm run check`, `npm run smoke`, `npm run compendium` and the rest are shortcuts for the commands in [[build-and-tools|The build and the tools]]. The development packages are esbuild (minifying), ESLint (checks), Prettier (formatting), Playwright (driving a browser for the tests), acorn (reading JavaScript for the code map and this book) and marked (turning this book's text into pages). The app itself needs none of them: it's plain HTML, CSS and JavaScript, plus the Leaflet map library, loaded from the web when a map is first shown.
