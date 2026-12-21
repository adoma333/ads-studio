// Cut each overlay element (badge, cards, buttons) to a transparent PNG + its position.
// usage: node engine/overlay-cut.mjs ads/<name>/overlay.html ads/<name>/overlay  id1,id2,...
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import { pathToFileURL } from 'node:url'; import path from 'node:path'; import fs from 'node:fs';
const [page_, outDir, ids] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await pg.goto(pathToFileURL(path.resolve(page_)).href); await pg.evaluate(() => document.fonts.ready);
const pos = {};
for (const id of ids.split(',')) {
  const r = await pg.evaluate(id => window.show(id), id); const pad = 30;
  const clip = { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad), width: Math.min(1080, r.w + 2 * pad), height: r.h + 2 * pad };
  await pg.screenshot({ path: path.join(outDir, id + '.png'), clip, omitBackground: true });
  pos[id] = { x: Math.round(clip.x), y: Math.round(clip.y) };
}
fs.writeFileSync(path.join(outDir, 'pos.json'), JSON.stringify(pos, null, 1));
await b.close(); console.log('cut', Object.keys(pos).length);
