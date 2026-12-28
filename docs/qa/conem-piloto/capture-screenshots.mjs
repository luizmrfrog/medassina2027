import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

// Uso: npm run dev:conem em um terminal e npm run screenshots:conem em outro.
// Exige o Google Chrome instalado.

const root = dirname(fileURLToPath(import.meta.url));
const outDir = join(root, 'screenshots');
mkdirSync(outDir, { recursive: true });

const widths = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const pages = [
  { name: 'home', url: 'http://localhost:5174/conem/' },
  { name: 'anais', url: 'http://localhost:5174/conem/anais/' },
];

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
});

for (const pageInfo of pages) {
  for (const width of widths) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
    });
    await page.goto(pageInfo.url, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    await page.screenshot({
      path: join(outDir, `${pageInfo.name}-${width}.png`),
      fullPage: true,
    });
    console.log(`${pageInfo.name} ${width}px overflow=${overflow}`);
    await page.close();
  }
}

const original = await browser.newPage({ viewport: { width: 1280, height: 900 } });
// A referência histórica nunca pode acessar serviços externos.
await original.route(/^https?:/, (route) => route.abort());
await original.goto(`file://${join(root, '../../references/site-base-original.html')}`, { waitUntil: 'domcontentloaded' });
await original.screenshot({
  path: join(outDir, 'original-1280.png'),
  fullPage: false,
});
await original.close();

await browser.close();
