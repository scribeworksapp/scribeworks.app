// Turns the PNGs the app repo draws into the WebP files in site/img.
//
// In the app repo (scribeworksapp/scribeworks), draw the landing scenes:
//   cd src/ScribeWorks.Client && pnpm run pictures -- -g landing
//   cd src/ScribeWorks.Mobile && pnpm run pictures -- -g landing
// Then, here, with sharp installed (npm install --no-save sharp):
//   node tools/webp.mjs <path to scribeworks>/src/pictures-out
//
// Every <pictures-out>/{web,phone}/landing-<name>-<light|dark>.png becomes site/img/<name>-<light|dark>.webp.
// Web pictures are 2000 px wide and phone pictures 600 px wide, which is twice what the page shows them at.
// The lock-card-* photos are not drawn from the app and are left alone.
import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = { web: 2000, phone: 600 };
if (!process.argv[2]) throw new Error('Usage: node tools/webp.mjs <path to scribeworks>/src/pictures-out');
const from = path.resolve(process.argv[2]);
const out = path.resolve(import.meta.dirname, '../site/img');

for (const [kind, width] of Object.entries(WIDTHS)) {
  const dir = path.join(from, kind);
  for (const file of readdirSync(dir).filter((f) => f.startsWith('landing-') && f.endsWith('.png'))) {
    const target = path.join(out, `${file.replace(/^landing-/, '').replace(/\.png$/, '')}.webp`);
    const info = await sharp(path.join(dir, file)).resize({ width }).webp({ quality: 80, effort: 6 }).toFile(target);
    console.log(`${path.basename(target)}  ${info.width}x${info.height}  ${Math.round(statSync(target).size / 1024)} KB`);
  }
}
