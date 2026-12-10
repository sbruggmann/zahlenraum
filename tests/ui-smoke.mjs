// UI-Smoke-Test ueber beide Kapitel (optional, braucht Playwright):
//   npx -y -p playwright node tests/ui-smoke.mjs   (ggf. vorher: npx playwright install chromium)
// Faengt vor allem Namenskollisionen / Laufzeitfehler beim Tab-Wechsel ab.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';

// Playwright laden: normal, sonst ueber NODE_PATH bzw. die von `npx -p` gesetzten PATH-Eintraege.
async function loadPlaywright() {
  try { return await import('playwright'); } catch (e) { /* weiter */ }
  const dirs = (process.env.NODE_PATH || '').split(path.delimiter)
    .concat((process.env.PATH || '').split(path.delimiter).filter(d => d.endsWith(path.join('node_modules', '.bin'))).map(d => path.dirname(d)))
    .filter(Boolean);
  for (const d of dirs) {
    try { return createRequire(path.join(d, 'x.js'))('playwright'); } catch (e) { /* weiter */ }
  }
  console.error('Playwright nicht gefunden. Aufruf: npx -y -p playwright node tests/ui-smoke.mjs');
  process.exit(2);
}
const { chromium } = await loadPlaywright();

const file = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const errors = [];
const fails = [];
const check = (ok, msg) => { if (!ok) { fails.push(msg); console.error('FAIL: ' + msg); } };

const NUM = ['house', 'flash', 'line'];
const TIME = ['pie', 'read', 'set'];
const ORDERS = [
  [['num', NUM]],
  [['time', TIME]],
  [['time', ['pie', 'read', 'set']], ['num', ['house', 'flash', 'line']]],   // Kuchen vor Zahlenhaus
  [['num', ['house', 'line']], ['time', ['set', 'pie']], ['num', ['flash', 'house']], ['time', ['read', 'pie']]],
];

const browser = await chromium.launch();
const page = await browser.newPage();
page.on('pageerror', e => { errors.push(e.message); console.error('PAGEERROR: ' + e.message); });
page.on('console', m => { if (m.type() === 'error') console.error('console.error: ' + m.text()); });

async function houseCheck(label) {
  const n = await page.locator('#hs-row > *').count();
  check(n === 4, `${label}: #hs-row hat ${n} statt 4 Kinder`);
}

// Start: Auswahl Zahlen/Uhrzeit, Vorlesen aus, Kachel führt direkt zur ersten Übung
for (const [chap, first] of [['num', 'house'], ['time', 'pie']]) {
  await page.goto('file://' + file);
  check(await page.locator('#p-start').isVisible(), 'Start: Auswahl sichtbar');
  check(await page.locator('#tabs-num').isHidden() && await page.locator('#tabs-time').isHidden(), 'Start: keine Reiter');
  check(await page.getAttribute('#sound', 'aria-pressed') === 'false', 'Start: Vorlesen aus');
  await page.click(`.start-tile[data-chapter="${chap}"]`);
  check(await page.locator('#p-' + first).isVisible(), `Start → ${chap}: ${first} sichtbar`);
  if (first === 'house') await houseCheck('Start Zahlenhaus');
  await page.click('#home');
  check(await page.locator('#p-start').isVisible(), 'Titel führt zurück zur Auswahl');
}

for (const [i, order] of ORDERS.entries()) {
  await page.goto('file://' + file);
  for (const [chap, tabs] of order) {
    await page.click('#chap-' + chap);
    for (const t of tabs) {
      await page.click('#tab-' + t);
      check(await page.locator('#p-' + t).isVisible(), `Reihenfolge ${i}: Panel ${t} sichtbar`);
      if (t === 'house') await houseCheck(`Reihenfolge ${i} Zahlenhaus`);
      await page.waitForTimeout(50);
    }
  }
}

// Bereich- und Zifferblatt-Umschalter
await page.goto('file://' + file);
await page.click('#chap-num');
for (const r of ['r10', 'r20', 'r10']) { await page.click('#' + r); await page.click('#tab-house'); await houseCheck('Bereich ' + r); await page.click('#tab-flash'); }
await page.click('#chap-time');
for (const c of ['clock-24', 'clock-12', 'clock-24']) {
  await page.click('#' + c);
  for (const t of ['pie', 'read', 'set']) await page.click('#tab-' + t);
}

// Alle Zahlenhaus-Spiele starten
await page.goto('file://' + file);
await page.click('#chap-time'); await page.click('#tab-pie');            // Kuchen zuerst
await page.click('#chap-num'); await page.click('#tab-house');
await houseCheck('Zahlenhaus (Entdecken)');
await page.click('#hs-mode-play');
for (const g of ['hunt', 'build', 'calc']) {
  if (!(await page.locator('#hs-chooser').isVisible())) await page.click('#hs-back');
  await page.click(`.hs-tile[data-game="${g}"]`);
  await houseCheck('Zahlenhaus-Spiel ' + g);
  check(await page.locator('#hs-gamebar').isVisible(), `Spiel ${g}: Spielleiste sichtbar`);
}

// Blitzblick: nach Tab-Wechsel keine Timer-Folgen
await page.click('#tab-flash'); await page.click('#fl-start');
await page.click('#tab-line');
await page.waitForTimeout(1300);
check(await page.locator('#fl-opts').isHidden(), 'Blitzblick: Antworten nach Tab-Wechsel nicht aufgetaucht');

check(errors.length === 0, `${errors.length} pageerror(s)`);
await browser.close();
if (fails.length) { console.error(`\n${fails.length} Pruefung(en) fehlgeschlagen`); process.exit(1); }
console.log('UI-Smoke: OK');
