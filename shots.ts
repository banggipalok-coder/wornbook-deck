// WORNBOOK screenshot tool (Node 22, standard library only).
// Renders the real game headlessly at 1280x800 via the staged ?shot= states
// in game/index.html, then converts PNG -> JPEG (<=256 KiB, the dossier cap)
// with python3 + Pillow.
//
// Run: node shots.ts [cover|map|campfire|elite|boss ...]   (default: all four dossier shots)
// Chrome binary: $CHROME_BIN, else the Playwright Chromium under ~/.cache.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const pwChrome = join(homedir(), '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome');
const chrome = process.env.CHROME_BIN ?? (existsSync(pwChrome) ? pwChrome : 'chromium');
const shots: Record<string, string> = {
  cover: '01-cover.jpg',
  map: '02-map.jpg',
  campfire: '03-campfire.jpg',
  elite: '04-elite.jpg',
  boss: '04-boss.jpg',
};
const wanted = process.argv.slice(2).length ? process.argv.slice(2) : ['cover', 'map', 'campfire', 'elite'];
mkdirSync(join(here, 'screenshots'), { recursive: true });

for (const kind of wanted) {
  const file = shots[kind];
  if (!file) { console.error(`unknown shot: ${kind}`); process.exitCode = 1; continue; }
  const png = join(here, 'screenshots', `.tmp-${kind}.png`);
  const url = `file://${join(here, 'game', 'index.html')}?shot=${kind}`;
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-sandbox',
    '--force-device-scale-factor=1', '--window-size=1280,800',
    '--virtual-time-budget=4000', `--screenshot=${png}`, url,
  ], { stdio: 'pipe' });
  execFileSync('python3', ['-c', `
from PIL import Image
import os
src, dst = ${JSON.stringify(png)}, ${JSON.stringify(join(here, 'screenshots', file))}
im = Image.open(src).convert('RGB')
for q in (88, 82, 76, 70, 64):
    im.save(dst, 'JPEG', quality=q)
    if os.path.getsize(dst) <= 262144: break
print(dst, os.path.getsize(dst), 'bytes')
`], { stdio: 'inherit' });
  execFileSync('rm', ['-f', png]);
}
console.log('shots done');
