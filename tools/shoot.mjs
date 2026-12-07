// Renders the pictures in site/img from the design mockups in scribeworksapp/scribeworks
// (design/<folder>/<name>-mockups.html), in light and dark, as WebP.
// The mockup pages carry review furniture (the sticky theme bar, the Q badges); it is hidden here.
// Needs playwright-core, a Chromium binary in CHROME, and cwebp on the PATH.
//   CHROME=<chrome-headless-shell> node tools/shoot.mjs <path to scribeworks/design>
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

// [output name, mockup folder, frame id in the caption (W6, P2…), output width in px]
const SHOTS = [
  ['web-recording', 'scr-2-v1', 'W2', 2000],
  ['phone-recordings', 'scr-2-v1', 'P2', 600],
  ['phone-record', 'scr-2-v1', 'P3', 600],
  ['phone-share-in', 'scr-2-v1', 'P9', 600],
  ['phone-recorder', 'scr-2-v1', 'P8', 600],
  ['summary', 'scr-3-summaries', 'W6', 2000],
  ['clean-up', 'scr-4-cleanup', 'W7', 2000],
  ['speakers', 'scr-5-speakers', 'W6', 2000],
  ['models', 'scr-6-llm', 'W7', 2000],
  ['agents', 'scr-7-mcp', 'W6', 2000],
  ['share', 'scr-8-10-signin-sharing', 'W10', 2000],
  ['webhooks', 'scr-9-webhooks', 'W10', 2000],
];

// Text changed in the mockups before the shot. The summary mockup was drawn before speakers
// existed, so its note about that goes. The site names no recorder brand, so the v1 mockups'
// brand name becomes a generic one. Longer strings first.
const TEXT_SWAPS = [
  [" Speakers aren't identified yet, so check them.", ''],
  ['Plaud NOTE nearby', 'Recorder nearby'],
  ['Plaud NOTE', 'Voice recorder'],
  ['the Plaud app', "the recorder's own app"],
  ['Plaud', 'Recorder'],
];

const design = path.resolve(process.argv[2]);
const out = path.resolve(import.meta.dirname, '../site/img');
const tmp = mkdtempSync(path.join(tmpdir(), 'shoot-'));
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });

let folder;
for (const [name, dir, id, width] of SHOTS) {
  if (dir !== folder) {
    folder = dir;
    await page.goto(pathToFileURL(path.join(design, dir, `${dir}-mockups.html`)).href, { waitUntil: 'load' });
    await page.addStyleTag({ content: '.controls, .qref { display: none !important; }' });
    await page.evaluate((swaps) => {
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = walk.nextNode()); ) {
        for (const [from, to] of swaps) n.textContent = n.textContent.replaceAll(from, to);
      }
    }, TEXT_SWAPS);
  }
  const frame = await page.evaluateHandle((want) => {
    for (const w of document.querySelectorAll('.ph-wrap, .web-wrap')) {
      const h = w.querySelector('.cap h3');
      const parts = h ? h.childNodes[0].textContent.split('·').map((x) => x.trim()) : [];
      if (parts.includes(want)) return w.querySelector('.phone, .browser');
    }
    return null;
  }, id);
  const el = frame.asElement();
  if (!el) throw new Error(`${dir}: no frame ${id}`);
  for (const theme of ['light', 'dark']) {
    await page.evaluate((t) => document.body.classList.toggle('dark', t === 'dark'), theme);
    const png = path.join(tmp, `${name}-${theme}.png`);
    await el.screenshot({ path: png });
    execFileSync('cwebp', ['-quiet', '-q', '82', '-resize', String(width), '0', png, '-o', path.join(out, `${name}-${theme}.webp`)]);
    console.log(`${name}-${theme}.webp`);
  }
}
await browser.close();
rmSync(tmp, { recursive: true });
