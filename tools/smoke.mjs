#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, creates a PIN if the app asks for one, checks the footer
   version, and walks through the app the way it's used. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

/* Made-up sample graves, for testing and the compendium's screenshots only: invented names and cemeteries, out in
   open water so the spot is nobody's, and headstone pictures drawn here. Never real people, places or photos. */
const GRAVE = { lat: 27.50012, lng: -90.50034 };
const HERE = { lat: GRAVE.lat - 0.00045, lng: GRAVE.lng - 0.0002 }; // about 50 m south-south-west of the grave
function sampleState() {
  const day = n => { const d = new Date(); d.setHours(10, 30, 0, 0); d.setDate(d.getDate() - n); return d; };
  const key = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const now = new Date();
  const loved = [
    { id: 's1', name: 'Rose Example', sex: 'f', relation: 'Grandmother', born: '1931-04-12', died: key(day(3)).replace(/^\d{4}/, '2015'),
      cemetery: 'Sample Memorial Gardens', plot: 'Section B, Row 4, by the cedar', notes: 'White stone with a carved rose.',
      lat: GRAVE.lat, lng: GRAVE.lng, acc: 3, photo: true, createdAt: day(120).toISOString(), pinnedAt: day(120).toISOString() },
    { id: 's2', name: 'Joseph Sample', sex: 'm', relation: 'Grandfather', born: '1928-09-30', died: '2009-02-14',
      cemetery: 'Sample Memorial Gardens', plot: 'Section B, Row 4', lat: GRAVE.lat + 0.00002, lng: GRAVE.lng + 0.00003, acc: 4,
      photo: false, createdAt: day(120).toISOString(), pinnedAt: day(119).toISOString() },
    { id: 's3', name: 'Clara Example', sex: 'f', relation: 'Aunt', born: '1950-06-01', died: '2021-11-20',
      cemetery: 'Example Parish Cemetery', lat: GRAVE.lat + 0.004, lng: GRAVE.lng - 0.003, acc: 5, photo: false,
      createdAt: day(60).toISOString(), pinnedAt: day(60).toISOString() },
    { id: 's4', name: 'Thomas Sample', sex: 'm', relation: 'Father', died: '2019-08-05', cemetery: 'Example Parish Cemetery',
      photo: false, createdAt: day(30).toISOString() }
  ];
  const visits = [];
  const add = (n, ids, kind, extra) => { const d = day(n); visits.push(Object.assign({ id: 'v' + n + kind[0], at: d.toISOString(), day: key(d), ids, kind, src: 'mark', lang: 'en', photos: [], note: '' }, extra)); };
  [100, 93, 86, 79, 40, 33, 26, 19, 12].forEach(n => add(n, ['s1', 's2'], 'visit'));
  [70, 50, 9, 6, 5, 4].forEach(n => add(n, ['s1'], 'prayer', { src: 'app' }));
  add(2, ['s1', 's2'], 'visit', { src: 'app', note: 'Left white roses. A quiet, sunny morning.', photos: [{ k: 'v:sample1', at: day(2).toISOString() }, { k: 'v:sample2', at: day(2).toISOString() }] });
  add(1, ['s3'], 'visit');
  return { v: 1, loved, visits, reflections: { [key(day(2))]: { text: 'Grateful for the years we had.', updatedAt: day(2).toISOString() } }, badges: {}, updatedAt: now.getTime() };
}

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      deviceScaleFactor: 1,
      geolocation: { latitude: HERE.lat, longitude: HERE.lng, accuracy: 4 },
      permissions: ['geolocation']
    });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    if (process.env.LEAFLET_JS) // a sandbox that can't reach cdnjs: LEAFLET_JS / LEAFLET_CSS point at local copies
      await ctx.route(/cdnjs\.cloudflare\.com\/.*leaflet\.min\.js/, r => r.fulfill({ path: process.env.LEAFLET_JS, contentType: 'text/javascript' }));
    if (process.env.LEAFLET_CSS)
      await ctx.route(/cdnjs\.cloudflare\.com\/.*leaflet\.min\.css/, r => r.fulfill({ path: process.env.LEAFLET_CSS, contentType: 'text/css' }));
    if (process.env.TILE_PNG)
      await ctx.route(/arcgisonline\.com|tile\.openstreetmap\.org/, r => r.fulfill({ path: process.env.TILE_PNG, contentType: 'image/png' }));
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) => {
      // The app's coordinate examples name a real place; screenshots show the made-up sample spot instead.
      await pg.evaluate(() => {
        const swap = t => t.replace(/30\.84712, -93\.28851/g, '27.50012, -90.50034').replace(/30°50′49\.6″N 93°17′18\.6″W/g, '27°30′00.4″N 90°30′01.2″W').replace(/30 50\.827 N, 93 17\.311 W/g, '27 30.007 N, 90 30.020 W');
        const c = document.getElementById('fCoord');
        if (c) c.placeholder = swap(c.placeholder);
        for (const el of document.querySelectorAll('#editOverlay .hint, .pin-status')) if (/93/.test(el.innerHTML)) el.innerHTML = swap(el.innerHTML);
      }).catch(() => {});
      return pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    };
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const hasPin = await pg.evaluate(() => !!document.getElementById('keypad') && !document.getElementById('lockScreen')?.hidden);
    if (hasPin) await shot('0-pin');
    if (hasPin) await step('create a PIN', async () => {
      for (let k = 0; k < 2; k++) {
        for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
        await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
      }
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
    });
    await step('footer version', async () => {
      const v = await pg.evaluate(() => (document.getElementById('appVersion') || document.querySelector('footer') || document.body).textContent);
      if (!v.includes(want)) throw new Error(`the footer doesn't show ${want} (the version in sw.js)`);
    });
    await pg.waitForTimeout(hasPin ? 1800 : 300); // let any 'PIN saved' message fade
    await shot('1-home', true);

    /* ---- Visit the Dead walk-through, with the made-up sample graves above ---- */
    await step('seed sample graves', async () => {
      await pg.evaluate(async st => {
        localStorage.setItem(LS_KEY, JSON.stringify(st));
        const draw = async (bg, carved) => {   // a simple drawn headstone picture, not a photo
          const c = document.createElement('canvas'); c.width = 480; c.height = 360; const x = c.getContext('2d');
          x.fillStyle = bg; x.fillRect(0, 0, 480, 360); x.fillStyle = '#6f8f5f'; x.fillRect(0, 280, 480, 80);
          x.fillStyle = '#d9d4c7'; x.beginPath(); x.moveTo(150, 300); x.lineTo(150, 150); x.arc(240, 150, 90, Math.PI, 0); x.lineTo(330, 300); x.fill();
          x.fillStyle = '#8a8475'; x.font = 'bold 20px serif'; x.textAlign = 'center'; x.fillText(carved, 240, 180); x.fillText('SAMPLE', 240, 215);
          return new Promise(r => c.toBlob(r, 'image/jpeg', 0.85));
        };
        await PH.put('h:s1', await draw('#a9c3d6', 'IN MEMORY'));
        await PH.put('v:sample1', await draw('#c9d7b8', 'R. EXAMPLE'));
        await PH.put('v:sample2', await draw('#e3cfa8', '+'));
      }, sampleState());
      await pg.reload();
      await pg.waitForTimeout(500);
      const n = await pg.evaluate(() => state.loved.length + '/' + state.visits.length);
      if (n !== '4/17') throw new Error('sample data not loaded: ' + n);
    });
    await shot('2-home-sample', true);

    await step('a loved one\'s page', async () => {
      await pg.evaluate(() => openLo('s1'));
      await pg.waitForTimeout(900);
      if (!(await pg.evaluate(() => document.querySelectorAll('#loBody .visit-row').length))) throw new Error('no visits listed');
    });
    await shot('3-loved-one');
    await step('edit and pin', async () => {
      await tap('#loEdit');
      await pg.waitForTimeout(900);
      const c = await pg.inputValue('#fCoord');
      if (!c.startsWith('27.50012')) throw new Error('coordinates field shows ' + c);
    });
    await pg.evaluate(() => document.getElementById('fCoord').scrollIntoView({ block: 'center' }));
    await shot('4-edit-pin');
    await pg.evaluate(() => closeEdit());
    await pg.evaluate(() => hide('loOverlay'));

    await step('pray, partway', async () => {
      await pg.evaluate(() => openPrayers({ id: 's1' }));
      await pg.waitForTimeout(300);
      await tap('#prayBody details.s1 > summary');
      for (const i of [0, 1]) await tap(`.hm-row[data-key$=":1"] .hm-rose[data-i="${i}"]`);
      await pg.waitForTimeout(500);
      const said = await pg.evaluate(() => hmCounts()['p:s1:1']);
      if (said !== 2) throw new Error('prayers said: ' + said);
    });
    await shot('5-prayers');
    await step('pray, all said', async () => {
      await pg.evaluate(() => { const b = rowBase(), c = hmCounts(); for (let k = 1; k <= 4; k++) c[b + k] = seqFor(b + k).length; hmSave(); });
      await tap('#prayClose');
      await pg.evaluate(() => openPrayers({ id: 's1' }));
      await pg.waitForTimeout(500);
      if (!(await pg.evaluate(() => !!document.getElementById('finVisit')))) throw new Error('no finish buttons');
    });
    await shot('6-prayers-finish');
    await step('Latin', async () => {
      await tap('#langBtn');
      await pg.waitForTimeout(300);
      await pg.evaluate(() => { const c = hmCounts(), b = rowBase(); c[b + 1] = 1; c[b + 2] = 0; c[b + 3] = 0; c[b + 4] = 0; hmSave(); redrawKeepingPlace(); resumePlace(); });
      await pg.waitForTimeout(400);
      if (!/Requiem/.test(await pg.evaluate(() => $('prayBody').textContent))) throw new Error('no Latin');
    });
    await shot('7-prayers-latin');
    await pg.evaluate(() => { lang = 'en'; try { localStorage.setItem(LS_KEY + '-lang', 'en'); } catch (e) {} const c = hmCounts(); for (const k in c) delete c[k]; hmSave(); hide('prayOverlay'); });

    await step('mark a visit', async () => {
      await tap('#markBtn');
      await pg.waitForTimeout(200);
      if (await pg.evaluate(() => $('markOverlay').hidden)) throw new Error('Mark a visit did not open');
    });
    await shot('8-mark-visit');
    await pg.evaluate(() => hide('markOverlay'));
    await step('edit a visit with photos', async () => {
      await pg.evaluate(() => openMem(state.visits.find(v => v.photos.length).id));
      await pg.waitForTimeout(600);
      if ((await pg.evaluate(() => document.querySelectorAll('#memGrid img').length)) !== 2) throw new Error('visit photos missing');
    });
    await shot('9-edit-visit');
    await pg.evaluate(() => hide('memOverlay'));
    await step('calendar day', async () => {
      await pg.evaluate(() => openCalDay(state.visits.find(v => v.photos.length).day));
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => document.querySelectorAll('#calDayList li').length))) throw new Error('day is empty');
    });
    await shot('10-calendar-day');
    await pg.evaluate(() => hide('calDayOverlay'));

    await step('map view', async () => {
      await tap('#modeMap');
      await pg.waitForTimeout(1500);
      await tap('#mapMeBtn');
      await pg.waitForTimeout(800);
      if (!(await pg.evaluate(() => /away/.test($('nearList').textContent)))) throw new Error('no distances');
    });
    await shot('11-map', true);
    await step('walk to the grave', async () => {
      await pg.evaluate(() => openFind('s1'));
      await pg.waitForTimeout(1500);
      if (!/ft/.test(await pg.evaluate(() => $('findDist').textContent))) throw new Error('no distance');
    });
    await shot('12-walk');
    await pg.evaluate(() => closeFind());
    await tap('#modeLoved');
    await pg.waitForTimeout(300);

    await step('achievement', async () => {
      await pg.evaluate(() => showBadges([BADGES.find(b => state.badges[b.id])], false));
      await pg.waitForTimeout(300);
    });
    await shot('13-achievement');
    await pg.evaluate(() => { badgeQueue = []; hide('badgeOverlay'); });
    await step('share loved ones', async () => {
      await tap('#shareLBtn');
      await pg.waitForTimeout(200);
      if ((await pg.evaluate(() => document.querySelectorAll('#shareLWho input').length)) !== 4) throw new Error('share list');
    });
    await shot('14-share');
    await pg.evaluate(() => hide('shareLOverlay'));
    await step('the PIN screen (Set a PIN, then Cancel)', async () => {
      await tap('#changePinBtn');
      await pg.waitForTimeout(250);
      if (await pg.evaluate(() => $('lockScreen').hidden)) throw new Error('Set a PIN did not show the PIN screen');
      await shot('15-pin');
      await tap('#lockCancel');
      await pg.waitForTimeout(200);
      if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('Cancel did not close the PIN screen');
    });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
