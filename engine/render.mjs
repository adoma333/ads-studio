#!/usr/bin/env node
// Render an ads-studio scene to MP4.
// usage: node engine/render.mjs ads/<name>/scene.html out/<name>.mp4 [--fps 30] [--audio file.mp3] [--still 3.5,9,14]
//   --still t1,t2  : only save PNG stills at those times (fast preview), no video.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('playwright')); }
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : dflt; };
const [scenePath, outPath] = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (!scenePath || !outPath) { console.error('usage: render.mjs scene.html out.mp4 [--fps 30] [--audio a.mp3] [--still 1,2]'); process.exit(1); }
const fps = Number(opt('--fps', 30));
const audio = opt('--audio', null);
const stills = opt('--still', null);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('pageerror', e => { console.error('scene error:', e.message); });
await page.goto(pathToFileURL(path.resolve(scenePath)).href);
await page.evaluate(() => window.__ready);
const duration = await page.evaluate(() => window.__duration);

fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });

if (stills) {
  const base = outPath.replace(/\.(mp4|png)$/, '');
  for (const t of stills.split(',').map(Number)) {
    await page.evaluate(t => window.__setTime(t), t);
    const f = `${base}_t${t}.png`;
    await page.screenshot({ path: f });
    console.log('still', f);
  }
  await browser.close();
  process.exit(0);
}

const total = Math.round(duration * fps);const F0=Number(opt('--from',0)),F1=Math.min(total,Number(opt('--to',total)));
const ffArgs = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-'];
if (audio) ffArgs.push('-i', audio);
ffArgs.push('-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps));
if (audio) ffArgs.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
ffArgs.push('-movflags', '+faststart', outPath);
const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'inherit', 'inherit'] });

const t0 = Date.now();
for (let i = F0; i < F1; i++) {
  await page.evaluate(t => window.__setTime(t), i / fps);
  const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (i % fps === 0) process.stdout.write(`\rframe ${i}/${total}`);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
console.log(`\ndone ${outPath} — ${total} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
