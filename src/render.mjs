// Builds the front page for Thursday 3 December 2026 from stories.json and renders it to
// entry.png (1024x1024) with headless Chromium. Run: node src/render.mjs
// A second Chromium pass dumps the DOM so any text box that overflows its card fails the build.

import { mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { renderScene } from './scenes.mjs';
import { renderWorldMap } from './worldmap.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = dirname(here);
const data = JSON.parse(readFileSync(join(here, 'stories.json'), 'utf8'));
const CHROME = process.env.CHROME ?? '/home/suuto/.cache/ms-playwright/chromium-1254/chrome-linux64/chrome';

const STATUS = {
  CONFIRMED: '#1f6e43',
  OFFICIAL: '#1d4f91',
  REPORTED: '#8a6a12',
  CLAIM: '#a33a2a',
  TODAY: '#a33a2a',
  DUE: '#6b4fa3',
};

const esc = (s) => String(s)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function chip(status) {
  const color = STATUS[status];
  if (!color) throw new Error(`unknown status ${status}`);
  return `<span class="chip" style="background:${color}">${status}</span>`;
}

const illustrated = [...data.leads, ...data.cards];
illustrated.forEach((s, i) => { s.n = i + 1; });
data.briefs.forEach((b, i) => { b.n = illustrated.length + i + 1; });
const all = [...illustrated, ...data.briefs];
const regions = new Set(all.map((s) => s.region));
const fields = new Set(all.map((s) => s.field));

function kicker(s, withField = true) {
  const field = withField ? ` <i>— ${esc(s.field)}</i>` : '';
  return `<div class="kicker"><b>${s.n}</b> · ${esc(s.region)} · ${esc(s.place)}${field}</div>`;
}

function leadCard(s) {
  return `<article class="lead">
    <div class="art">${renderScene(s.scene, s.n)}
      <div class="badge"><b>${esc(s.stat.value)}</b><span>${esc(s.stat.label)}</span></div>
    </div>
    ${kicker(s)}
    <h2>${esc(s.headline)}</h2>
    <p>${esc(s.summary)}</p>
    <p class="why"><b>Why it matters:</b> ${esc(s.why)}</p>
    <div class="src">Source: ${esc(s.source)} ${chip(s.status)}</div>
  </article>`;
}

function gridCard(s) {
  return `<article class="card">
    <div class="art">${renderScene(s.scene, s.n)}
      <div class="badge sm"><b>${esc(s.stat.value)}</b></div>
    </div>
    ${kicker(s, false)}
    <h3>${esc(s.headline)}</h3>
    <p>${esc(s.summary)}</p>
    <div class="src">${esc(s.source)} ${chip(s.status)}</div>
  </article>`;
}

function brief(b) {
  return `<li><span class="bn">${b.n}</span><b>${esc(b.place)}</b> ${esc(b.text)} <span class="bs">— ${esc(b.source)}</span></li>`;
}

const half = Math.ceil(data.briefs.length / 2);
const pins = all.filter((s) => s.lon != null).map((s) => ({ n: s.n, lon: s.lon, lat: s.lat, numbered: s.n <= illustrated.length, color: s.n <= 3 ? '#b3261e' : '#1d2433' }));

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1024px; height: 1024px; overflow: hidden; }
body { background: #f7f2e7; color: #1d2433; font-family: 'Ubuntu Sans', 'DejaVu Sans', sans-serif; }
.page { position: absolute; left: 0; top: 0; width: 1024px; height: 1024px; padding: 12px 16px 0; display: flex; flex-direction: column; }
.serif { font-family: 'DejaVu Serif', serif; }
.top { display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 700; letter-spacing: 1.6px; color: #b3261e; border-bottom: 2px solid #1d2433; padding-bottom: 3px; }
.top span:last-child { color: #1d2433; }
.masthead { background: #1d2433; color: #f7f2e7; margin: 0 -16px; padding: 2px 16px 0; }
.mast { display: flex; align-items: flex-end; gap: 14px; padding: 2px 0 2px; }
.mast h1 { font-family: 'DejaVu Serif', serif; font-size: 46px; line-height: 1.12; letter-spacing: -1.5px; flex: 1; white-space: nowrap; }
.counts { display: flex; gap: 6px; }
.counts div { border: 1.5px solid #f7f2e7; padding: 2px 8px 3px; text-align: center; min-width: 74px; }
.counts b { display: block; font-family: 'DejaVu Serif', serif; font-size: 25px; color: #ffcf5c; line-height: 1.05; }
.counts span { font-size: 9.5px; font-weight: 700; letter-spacing: 1px; }
.deck { font-size: 14.5px; font-weight: 500; padding: 1px 0 5px; color: #ffe8b0; white-space: nowrap; overflow: hidden; }
.clock { display: flex; gap: 0; font-size: 10.5px; padding: 3px 0; border-bottom: 3px double #1d2433; white-space: nowrap; }
.clock div { flex: 1; padding: 0 5px; border-left: 1px solid #c9bfa8; overflow: hidden; }
.clock div:first-child { border-left: 0; padding-left: 0; flex: 0 0 auto; font-weight: 700; color: #b3261e; letter-spacing: 1px; }
.clock b { color: #b3261e; }
.leads { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding-top: 8px; }
.art { position: relative; overflow: hidden; border: 1px solid #1d2433; }
.art svg { display: block; width: 100%; height: 100%; }
.lead .art { height: 120px; }
.card .art { height: 75px; }
.badge { position: absolute; right: 0; top: 0; background: #b3261e; color: #fff; padding: 2px 7px 3px; text-align: center; box-shadow: -1px 1px 0 #1d2433; }
.badge b { display: block; font-family: 'DejaVu Serif', serif; font-size: 18px; line-height: 1.05; }
.badge span { display: block; font-size: 9px; letter-spacing: 0.6px; text-transform: uppercase; }
.badge.sm { padding: 1px 5px 2px; }
.badge.sm b { font-size: 12.5px; }
.kicker { font-size: 9.5px; font-weight: 700; letter-spacing: 0.3px; color: #b3261e; text-transform: uppercase; margin-top: 4px; white-space: nowrap; overflow: hidden; }
.kicker b { display: inline-block; background: #b3261e; color: #fff; border-radius: 8px; min-width: 15px; text-align: center; padding: 0 3px; }
.kicker i { font-style: normal; color: #5a5f6b; }
.lead h2 { font-family: 'DejaVu Serif', serif; font-size: 19.5px; line-height: 1.12; margin-top: 2px; height: 44px; overflow: hidden; }
.lead p { font-size: 12.2px; line-height: 1.28; margin-top: 2px; height: 32px; overflow: hidden; }
.lead p.why { font-size: 11.4px; height: 30px; color: #2c3344; border-left: 3px solid #b3261e; padding-left: 5px; }
.lead p.why b { color: #b3261e; }
.numbers { display: flex; align-items: stretch; border-bottom: 1px solid #1d2433; padding: 3px 0; }
.numbers div { flex: 1; padding: 0 6px; border-left: 1px solid #c9bfa8; line-height: 1.05; white-space: nowrap; overflow: hidden; }
.numbers div b { display: block; font-family: 'DejaVu Serif', serif; font-size: 21px; color: #b3261e; }
.numbers div span { font-size: 10px; font-weight: 600; }
.numbers .nlabel { flex: 0 0 64px; border-left: 0; padding-left: 0; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: #1d2433; white-space: normal; align-self: center; }
.src { font-size: 9.5px; color: #5a5f6b; margin-top: 2px; display: flex; justify-content: space-between; align-items: center; white-space: nowrap; }
.chip { color: #fff; font-weight: 700; font-size: 8.5px; letter-spacing: 0.6px; padding: 1px 5px; border-radius: 2px; }
.grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px 10px; padding-top: 8px; margin-top: 7px; border-top: 1px solid #1d2433; }
.card h3 { font-size: 13.4px; line-height: 1.13; margin-top: 1px; height: 31px; overflow: hidden; font-weight: 700; }
.card p { font-size: 10.4px; line-height: 1.25; margin-top: 2px; height: 26px; overflow: hidden; color: #2c3344; }
.card .src { font-size: 8.8px; }
.bottom { display: grid; grid-template-columns: 330px minmax(0, 1fr); gap: 14px; margin-top: 8px; border-top: 3px double #1d2433; padding-top: 5px; flex: 1; min-height: 0; }
.sect { font-size: 10px; font-weight: 700; letter-spacing: 1.2px; color: #b3261e; margin-bottom: 3px; }
.map { border: 1px solid #1d2433; height: 122px; overflow: hidden; }
.map svg { display: block; width: 100%; height: 100%; }
.datecheck { margin-top: 3px; border: 1.5px solid #b3261e; padding: 2px 6px; font-size: 9.6px; line-height: 1.25; white-space: nowrap; overflow: hidden; }
.datecheck b { color: #b3261e; }
.briefs { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 0 14px; }
.briefs ul { list-style: none; }
.briefs li { font-size: 12px; line-height: 1.25; padding: 1px 0; border-bottom: 1px dotted #c9bfa8; white-space: nowrap; overflow: hidden; text-overflow: clip; }
.bn { display: inline-block; min-width: 17px; font-weight: 700; color: #b3261e; }
.bs { color: #6b6f78; }
.foot { font-size: 8.8px; color: #4a4f5c; border-top: 1px solid #1d2433; margin-top: 4px; padding: 3px 0 5px; line-height: 1.3; }
</style></head><body><div class="page">
  <div class="top"><span>THE WORLD IN ONE DAY · ONE-PAGE GLOBAL EDITION</span><span>${all.length} STORIES · ${regions.size} REGIONS · THU 3 DEC 2026</span></div>
  <div class="masthead">
  <div class="mast">
    <h1>${esc(data.date)}</h1>
    <div class="counts">
      <div><b>${all.length}</b><span>STORIES</span></div>
      <div><b>${regions.size}</b><span>REGIONS</span></div>
      <div><b>${fields.size}</b><span>FIELDS</span></div>
    </div>
  </div>
  <div class="deck">${esc(data.deck)}</div>
  </div>
  <div class="numbers"><div class="nlabel">THE DAY IN NUMBERS</div>${data.numbers.map((x) => `<div><b>${esc(x.value)}</b><span>${esc(x.label)}</span></div>`).join('')}</div>
  <div class="clock"><div>THE DAY (UTC)</div>${data.timeline.map((t) => `<div><b>${esc(t.when)}</b> ${esc(t.text)}</div>`).join('')}</div>
  <section class="leads">${data.leads.map(leadCard).join('')}</section>
  <section class="grid">${data.cards.map(gridCard).join('')}</section>
  <section class="bottom">
    <div>
      <div class="sect">WHERE IT HAPPENED · RED = LEAD STORIES</div>
      <div class="map">${renderWorldMap(pins)}</div>
    </div>
    <div>
      <div class="sect">ALSO ON THURSDAY 3 DECEMBER — STORIES ${illustrated.length + 1}–${all.length}</div>
      <div class="briefs"><ul>${data.briefs.slice(0, half).map(brief).join('')}</ul><ul>${data.briefs.slice(half).map(brief).join('')}</ul></div>
    </div>
  </section>
  <div class="datecheck"><b>LEFT OUT, NOT 3 DECEMBER:</b> ${esc(data.dateCheck)}</div>
  <div class="foot">${esc(data.footer)}</div>
</div>
<pre id="overflow" style="display:none"></pre>
<script>
  const bad = [];
  for (const el of document.querySelectorAll('h1, h2, h3, p, li, .kicker, .deck, .clock div, .numbers div, .src, .datecheck, .foot')) {
    if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) bad.push(el.className + ' ' + el.tagName + ' +' + (el.scrollHeight - el.clientHeight) + 'h +' + (el.scrollWidth - el.clientWidth) + 'w: ' + el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 60));
  }
  const foot = document.querySelector('.foot').getBoundingClientRect();
  if (foot.bottom > 1024) bad.push('footer bottom at ' + foot.bottom);
  const dc = document.querySelector('.datecheck').getBoundingClientRect();
  if (dc.bottom > foot.top) bad.push('date check runs into footer');
  for (const el of [document.querySelector('.map'), ...document.querySelectorAll('.briefs li')]) {
    if (el.getBoundingClientRect().bottom > dc.top) bad.push('runs into date check: ' + el.textContent.trim().slice(0, 40));
  }
  document.getElementById('overflow').textContent = 'OVERFLOW<<' + bad.join('\\n') + '>>';
</script>
</body></html>`;

const tmpHtml = join(tmpdir(), 'news-image-20261203.html');
writeFileSync(tmpHtml, html, 'utf8');
const flags = ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--hide-scrollbars',
  '--force-device-scale-factor=1', '--window-size=1024,1024'];

const dom = execFileSync(CHROME, [...flags, '--dump-dom', `file://${tmpHtml}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const report = (dom.match(/OVERFLOW&lt;&lt;([\s\S]*?)&gt;&gt;/) ?? dom.match(/OVERFLOW<<([\s\S]*?)>>/))?.[1] ?? 'no report';
if (report.trim()) console.log(`layout overflow:\n${report}`);

const outPng = join(repoRoot, 'entry.png');
execFileSync(CHROME, [...flags, `--screenshot=${outPng}`, `file://${tmpHtml}`], { stdio: 'ignore' });
console.log(`${outPng}: ${statSync(outPng).size} bytes, ${all.length} stories, ${regions.size} regions, ${fields.size} fields`);
if (report.trim()) process.exitCode = 1;

// A plain outline of the page for reviewers (not shipped in the image): every story with its source.
const outline = {
  image: 'entry.png', size: '1024x1024', date: data.date,
  counts: { stories: all.length, regions: regions.size, fields: fields.size },
  stories: all.map((s) => ({ n: s.n, region: s.region, place: s.place, field: s.field,
    headline: s.headline ?? s.text, source: s.source, status: s.status ?? 'brief' })),
  dateCheck: data.dateCheck,
};
mkdirSync(join(repoRoot, 'out'), { recursive: true });
writeFileSync(join(repoRoot, 'out', 'dossier.json'), JSON.stringify(outline, null, 1));
