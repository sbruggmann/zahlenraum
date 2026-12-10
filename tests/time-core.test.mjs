import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('index.html', 'utf8');
const m = html.match(/<script id="zr-time-core">([\s\S]*?)<\/script>/);
assert.ok(m, 'zr-time-core Block fehlt in index.html');
const ctx = vm.createContext({ window: {} });
vm.runInContext(m[1], ctx);
// Objekte aus dem vm-Kontext haben fremde Prototypen -> per JSON in die Test-Realm holen,
// damit assert.deepEqual (strict) funktioniert.
const raw = ctx.window.ZRTime;
const T = {};
for (const k of Object.keys(raw)) T[k] = (...a) => {
  const r = raw[k](...a);
  return r === undefined ? r : JSON.parse(JSON.stringify(r));
};

const S = (h,m,mode=12) => T.spoken(h,m,mode);
test('volle/halbe/viertel', () => {
  assert.equal(S(3,0), 'drei Uhr');
  assert.equal(S(1,0), 'ein Uhr');
  assert.equal(S(3,15), 'Viertel nach drei');
  assert.equal(S(3,30), 'halb vier');
  assert.equal(S(3,45), 'Viertel vor vier');
});
test('5er-Formen', () => {
  assert.equal(S(3,5), 'fünf nach drei');   assert.equal(S(3,10), 'zehn nach drei');
  assert.equal(S(3,20), 'zwanzig nach drei');assert.equal(S(3,25), 'fünf vor halb vier');
  assert.equal(S(3,35), 'fünf nach halb vier');assert.equal(S(3,40), 'zwanzig vor vier');
  assert.equal(S(3,50), 'zehn vor vier');   assert.equal(S(3,55), 'fünf vor vier');
});
test('ungerade Minuten', () => {
  assert.equal(S(3,17), '17 Minuten nach drei');
  assert.equal(S(3,1),  'eine Minute nach drei');
  assert.equal(S(3,52), '8 Minuten vor vier');
  assert.equal(S(3,59), 'eine Minute vor vier');
});
test('12er-Grenze', () => {
  assert.equal(S(12,30), 'halb eins'); assert.equal(S(12,55), 'fünf vor eins');
  assert.equal(S(0,5), 'fünf nach zwölf'); assert.equal(S(11,45), 'Viertel vor zwölf');
});
test('24 h mit Tageszeit', () => {
  assert.equal(S(15,20,24), 'zwanzig nach drei am Nachmittag');
  assert.equal(S(11,45,24), 'Viertel vor zwölf am Vormittag');
  assert.equal(S(0,0,24),  'zwölf Uhr in der Nacht');
  assert.equal(S(12,30,24), 'halb eins am Mittag');
  assert.deepEqual([4,5,8,9,11,12,13,17,18,21,22].map(h=>T.dayPart(h).word),
    ['in der Nacht','am Morgen','am Morgen','am Vormittag','am Vormittag','am Mittag',
     'am Nachmittag','am Nachmittag','am Abend','am Abend','in der Nacht']);
});
test('dayPart Icons', () => {
  assert.equal(T.dayPart(2).icon, '🌙');
  assert.equal(T.dayPart(6).icon, '🌅');
  assert.equal(T.dayPart(10).icon, '☀️');
  assert.equal(T.dayPart(19).icon, '🌆');
});
test('spokenParts färbt Stunde und Minute', () => {
  const p = T.spokenParts(3,20,12);
  assert.deepEqual(p.filter(x=>x.kind==='hour').map(x=>x.text), ['drei']);
  assert.ok(p.some(x=>x.kind==='minute' && /zwanzig/.test(x.text)));
  assert.ok(T.spokenParts(3,30,12).some(x=>x.kind==='minute' && x.text==='halb'));
});
test('digital', () => {
  assert.deepEqual(T.digital(15,5,24), {hh:'15', mm:'05'});
  assert.deepEqual(T.digital(15,5,12), {hh:'3',  mm:'05'});
  assert.deepEqual(T.digital(0,0,12),  {hh:'12', mm:'00'});
  assert.deepEqual(T.digital(0,0,24),  {hh:'0',  mm:'00'});
});
test('add bündelt und entbündelt', () => {
  assert.deepEqual(T.add(3,55,5),  {h:4, m:0,  hourDelta:1});
  assert.deepEqual(T.add(23,55,5), {h:0, m:0,  hourDelta:1});
  assert.deepEqual(T.add(0,0,-1),  {h:23,m:59, hourDelta:-1});
  assert.deepEqual(T.add(3,10,15), {h:3, m:25, hourDelta:0});
});
test('angles', () => {
  assert.deepEqual(T.angles(3,30), {hour:105, minute:180});
  assert.deepEqual(T.angles(15,0), {hour:90,  minute:0});
});
test('dragMinute nimmt Stunde über die 12 mit', () => {
  assert.deepEqual(T.dragMinute(3,55,30,5),  {h:4, m:5});
  assert.deepEqual(T.dragMinute(4,5,330,5),  {h:3, m:55});
  assert.deepEqual(T.dragMinute(3,10,92,5),  {h:3, m:15});
  assert.deepEqual(T.dragMinute(3,10,92,1),  {h:3, m:15});
  assert.deepEqual(T.dragMinute(3,10,100,1), {h:3, m:17});
  assert.deepEqual(T.dragMinute(3,55,359,5), {h:4, m:0});
});
test('hourFromAngle behält Tageshälfte', () => {
  assert.equal(T.hourFromAngle(95, 14), 15);
  assert.equal(T.hourFromAngle(95, 2), 3);
});
test('hourFromAngle über die 12: nächste Stunde, kein 12-h-Sprung', () => {
  assert.equal(T.hourFromAngle(0, 11), 12);
  assert.equal(T.hourFromAngle(330, 12), 11);
  assert.equal(T.hourFromAngle(0, 23), 0);
  assert.equal(T.hourFromAngle(330, 0), 23);
  assert.equal(T.hourFromAngle(30, 12), 13);
  assert.equal(T.hourFromAngle(300, 1), 22);   // zwei Stunden zurück über Mitternacht
  assert.equal(T.hourFromAngle(0, 0), 0);
  assert.equal(T.hourFromAngle(180, 3), 6);
});
test('same', () => {
  assert.ok(T.same({h:3,m:20},{h:15,m:20},12));
  assert.ok(!T.same({h:3,m:20},{h:15,m:20},24));
});
test('randomTime respektiert Level/Modus', () => {
  for (let i=0;i<200;i++){
    const a=T.randomTime(1,12); assert.ok([0,30].includes(a.m) && a.h>=1 && a.h<=12);
    const b=T.randomTime(2,24); assert.ok(b.m%5===0 && b.h>=0 && b.h<=23);
  }
});
test('distractors: eindeutig, nie same, enthält gezielten Fehler', () => {
  for (const mode of [12,24]) for (let i=0;i<200;i++){
    const t=T.randomTime(3,mode), d=T.distractors(t,3,mode,3), all=[t,...d];
    assert.equal(d.length,3);
    for (let a=0;a<all.length;a++) for (let b=a+1;b<all.length;b++)
      assert.ok(!T.same(all[a],all[b],mode));
  }
  const d=T.distractors({h:3,m:30},1,12,3);
  assert.ok(d.some(x=>x.h===2 && x.m===30));
  const d24=T.distractors({h:15,m:20},2,24,3);
  assert.ok(d24.some(x=>x.h===3 && x.m===20));
});
