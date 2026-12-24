# Visit the Dead — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand** — a hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

## Releasing a change

1. Fetch the latest `main` first; other chats push to this repo (game controller support came from one). Keep their features.
2. Edit `src/` (prayer texts and Bible verses are in `src/js/data/`). New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
3. `node tools/version.mjs` bumps `VERSION` in `sw.js` and rebuilds; the footer and `APP_VERSION` follow it automatically.
4. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`. The smoke test uses made-up sample graves only.
5. Saved data: never break it. If its shape changes, migrate old data (as `migratePhotos` does for photos) and test with a sample of the old form.
6. Add a section to `CHANGELOG.md`.
7. Commit and push to `main`. CI runs the build check, lint and the smoke test.
8. `node tools/build.mjs --copies` writes the standalone (`dist/VisitTheDead.html`, asks for a PIN on first open) and blank (`dist/VisitTheDead-blank.html`, no PIN until set) copies for JD.
