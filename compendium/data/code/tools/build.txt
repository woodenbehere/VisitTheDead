#!/usr/bin/env node
/* Builds index.html from src/.
   src/index.template.html        the page, with markers for the CSS, the script and the version
   src/css/NNNN-name.css          the stylesheet, one file per part of the page, joined in number order
   src/js/<folder>/NNNN-name.js   the app, one file per feature. Files run in order of their number (NNNN),
                                  across all folders, in one shared scope, exactly as if they were one script.
   sw.js                          VERSION = "visitdead-vN" is the one place the version lives; the build
                                  puts N into the footer and APP_VERSION.
   Usage:  node tools/build.mjs            write index.html (whitespace-minified, names kept)
           node tools/build.mjs --dev      write index.html unminified (same as the sources, handy for debugging)
           node tools/build.mjs --check    exit 1 if index.html is out of date with src/ (used by CI)
           node tools/build.mjs --copies   also write dist/VisitTheDead.html (standalone, icons inside, no
                                           manifest, PIN asked on first open) and dist/VisitTheDead-blank.html (no PIN until one is set)
           node tools/build.mjs --out=FILE write somewhere else */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const args = process.argv.slice(2);
const dev = args.includes('--dev'),
  check = args.includes('--check'),
  copies = args.includes('--copies');
const outArg = (args.find(a => a.startsWith('--out=')) || '').slice(6);

/* every NNNN-name file under dir, in number order; two files may not share a number */
export function numbered(dir, ext) {
  const out = [];
  const walk = d => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (new RegExp(`^\\d{4}-.*\\${ext}$`).test(e.name)) out.push(p);
    }
  };
  walk(dir);
  out.sort((a, b) => parseInt(path.basename(a)) - parseInt(path.basename(b)));
  const seen = new Map();
  for (const f of out) {
    const n = parseInt(path.basename(f));
    if (seen.has(n)) throw new Error(`two files share number ${n}: ${seen.get(n)} and ${f}`);
    seen.set(n, f);
  }
  return out;
}
export const jsFiles = () => numbered(path.join(SRC, 'js'), '.js');
export const cssFiles = () => numbered(path.join(SRC, 'css'), '.css');

export function version() {
  const m = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8').match(/VERSION\s*=\s*["']visitdead-v(\d+)["']/);
  if (!m) throw new Error('sw.js: VERSION = "visitdead-vN" not found');
  return m[1];
}

export function sources() {
  const v = version(),
    read = f => fs.readFileSync(f, 'utf8');
  return {
    v,
    tpl: read(path.join(SRC, 'index.template.html')).replace(/@@VERSION@@/g, v),
    css: cssFiles().map(read).join(''),
    js: jsFiles().map(read).join('').replace(/@@VERSION@@/g, v),
  };
}

async function esbuild() {
  for (const p of [process.env.ESBUILD, 'esbuild', '/opt/npm-tools/node_modules/esbuild/lib/main.js'])
    if (p)
      try {
        const m = await import(p);
        return m.default || m;
      } catch (e) {}
  return null;
}
/* whitespace and syntax only: names are kept, so the browser console can still reach the app's functions */
export async function minify(js, css) {
  const esb = await esbuild();
  if (!esb) {
    console.warn('esbuild not found: writing unminified');
    return { js, css };
  }
  const o = { minifyWhitespace: true, minifySyntax: true, minifyIdentifiers: false, legalComments: 'none', charset: 'utf8' };
  const r = await esb.transform('(()=>{\n' + js + '\n})();', { ...o, target: 'es2020' });
  const j = r.code
    .trim()
    .replace(/^\(\(\)=>\{/, '')
    .replace(/\}\)\(\);?$/, '');
  /* Prettier writes "--bg: #fff"; the space after a custom property's colon means nothing, so drop it */
  const c = (await esb.transform(css, { ...o, loader: 'css' })).code.trim().replace(/([{;](--[\w-]+)):\s+/g, '$1:');
  return { js: j, css: c };
}

export const page = (S, js, css) =>
  S.tpl.replace('/*@@CSS@@*/', () => css + '\n').replace('/*@@JS@@*/', () => js + '\n');

/* standalone copies: one file that works opened straight from the phone's files */
function standalone(html, blank) {
  const icon = f => 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'icons', f)).toString('base64');
  let s = html
    .replace(/<link rel="manifest"[^>]*>\n?/, '')
    .replace(/href="icons\/([\w-]+\.png)"/g, (m, f) => `href="${icon(f)}"`);
  // Visit the Dead's own setting is REQUIRE_PIN=false (no PIN until one is set): that is the blank copy.
  // The standalone copy asks for a PIN on first open, like the other prayer apps' standalone copies.
  const before = s;
  s = blank
    ? s.replace(/\bREQUIRE_PIN\s*=\s*(?:!1|false)/, 'REQUIRE_PIN=false') // minified, it may read REQUIRE_PIN=!1 in a list of consts
    : s.replace(/\bREQUIRE_PIN\s*=\s*(?:!1|false)/, 'REQUIRE_PIN=!0');
  if (s === before && !blank) throw new Error('standalone copy: REQUIRE_PIN=false not found');
  if (!/\bREQUIRE_PIN\s*=\s*(?:!1|false|!0)/.test(s)) throw new Error('copy: REQUIRE_PIN not found');
  return s;
}

async function main() {
  const S = sources();
  const out = outArg || path.join(ROOT, 'index.html');
  if (check) {
    const m = await minify(S.js, S.css),
      have = fs.readFileSync(out, 'utf8');
    if (have !== page(S, m.js, m.css) && have !== page(S, S.js, S.css)) {
      console.error('index.html is out of date: run  node tools/build.mjs');
      process.exit(1);
    }
    console.log('index.html is up to date');
    return;
  }
  const m = dev ? { js: S.js, css: S.css } : await minify(S.js, S.css);
  const html = page(S, m.js, m.css);
  fs.writeFileSync(out, html);
  console.log(
    `wrote ${path.relative(ROOT, out)} v${S.v}: ${(html.length / 1024).toFixed(0)} KB from ${jsFiles().length} script and ${cssFiles().length} style files${dev ? ' (unminified)' : ''}`
  );
  if (copies) {
    const d = path.join(ROOT, 'dist');
    fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(d, 'VisitTheDead.html'), standalone(html, false));
    fs.writeFileSync(path.join(d, 'VisitTheDead-blank.html'), standalone(html, true));
    console.log('wrote dist/VisitTheDead.html and dist/VisitTheDead-blank.html');
  }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
