// Takes a light and a dark screenshot of the demo page for every theme in themes/.
// Run with: npm install --no-save playwright && npx playwright install chromium && node scripts/screenshots.mjs
import { createServer } from 'node:http';
import { readFile, readdir, mkdir, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const root = process.cwd();
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json' };

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  const file = join(root, path);
  try {
    if (!file.startsWith(root) || !(await stat(file)).isFile()) throw new Error('not found');
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}`;

const themes = (await readdir(join(root, 'themes'), { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
await mkdir(join(root, 'screenshots'), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
for (const theme of themes) {
  for (const mode of ['light', 'dark']) {
    await page.goto(`${base}/demo/index.html?theme=${theme}&mode=${mode}&shot=1`, { waitUntil: 'networkidle' });
    // Load the theme's web fonts before the shot: the browser only fetches a font once text needs it.
    await page.evaluate(async () => {
      const families = [...CAELRIK_THEMES[demoTheme].fonts.matchAll(/family=([^:&]+)/g)].map((m) => m[1].replace(/\+/g, ' '));
      for (const family of families) {
        for (const weight of [400, 500, 600, 700]) await document.fonts.load(`${weight} 16px "${family}"`, 'Caelrik');
      }
      await document.fonts.ready;
    });
    await page.waitForTimeout(300);
    if (process.env.FONT_DEBUG) {
      const info = await page.evaluate(() => getComputedStyle(document.querySelector('.caelrik-admin-title')).fontFamily + ' | ' + [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`).filter((s) => !s.includes('unloaded')).slice(0, 6).join(', ') + ' | sheets ' + [...document.styleSheets].map((s) => (s.href || 'inline').split('/').slice(-1)[0].slice(0, 40)).join(' '));
      console.log(`::notice title=${theme}-${mode}::${info}`);
    }
    // Size the window to the whole page, so the toast sits in the corner rather than over the form.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewportSize({ width: 1440, height: Math.max(900, height) });
    await page.screenshot({ path: join(root, 'screenshots', `${theme}-${mode}.png`) });
    await page.setViewportSize({ width: 1440, height: 900 });
    console.log(`screenshots/${theme}-${mode}.png`);
  }
}
await browser.close();
server.close();
