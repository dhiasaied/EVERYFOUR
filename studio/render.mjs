// Renders the album photographs to public/photos. Usage: node studio/render.mjs [scene …] [--draft]
// Add --models for the cup, ball and medal stickers.
// Needs the dev server (npm run dev) and Microsoft Edge or Chrome.
import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'node:fs';
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const models = process.argv.includes('--models');
const ss = process.argv.includes('--draft') ? 1 : 2;
const out = process.env.OUT || 'public/photos'; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: process.env.CHANNEL || 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message.slice(0, 900)));
await p.goto(`http://localhost:5245/studio/${models ? 'models' : 'index'}.html`, { waitUntil: 'commit' }); await p.waitForFunction('window.studioReady', null, { timeout: 120000 });
const names = args.length ? args : await p.evaluate(() => window.sceneNames);
for (const n of names) { const t = Date.now(); const d = await p.evaluate(([n, s]) => window.renderScene(n, s), [n, ss]); writeFileSync(`${out}/${n}.webp`, Buffer.from(d.split(',')[1], 'base64')); console.log(n, Date.now() - t, 'ms'); }
await b.close();
