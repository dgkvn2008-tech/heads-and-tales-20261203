// Takes the screenshots in shots.json with headless Chrome (node tools/shoot.mjs [port]), from the
// game served by `node serve.ts --port <port>`, then writes each as a JPEG under screenshots/
// with ffmpeg (the gate caps a screenshot at 256 KiB). The pictures are the game's own renders.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = process.argv[2] ?? '8080';
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const shots = JSON.parse(readFileSync(join(root, 'shots.json'), 'utf8'));
const tmp = join(tmpdir(), 'heads-tales-shots');
mkdirSync(tmp, { recursive: true });
mkdirSync(join(root, 'screenshots'), { recursive: true });

for (const { name, query } of shots) {
  const png = join(tmp, `${name}.png`);
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1280,720', '--virtual-time-budget=15000', `--user-data-dir=${join(tmp, 'profile')}`,
    `--screenshot=${png}`, `http://localhost:${port}/${query}`,
  ], { stdio: 'ignore' });
  const out = join(root, 'screenshots', name);
  rmSync(out, { force: true });
  execFileSync('ffmpeg', ['-loglevel', 'error', '-i', png, '-q:v', '3', out]);
  console.log(`${name}: ${statSync(out).size} bytes`);
}
