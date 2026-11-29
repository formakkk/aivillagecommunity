// Takes screenshots of the built site at desktop, tablet and phone sizes, for comparing with the live site.
// Usage: npm run build, then start "npx astro preview" in another window, then: npm run shots [page]
// Pictures are saved in screenshots/ (not stored in GitHub).
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const page = process.argv[2] ?? '/';
const base = process.env.BASE_URL ?? 'http://localhost:4321';
const out = 'screenshots';
mkdirSync(out, { recursive: true });

const sizes = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 1024, height: 1000 },
  { name: 'phone', width: 390, height: 1000 },
];

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);
const slug = page === '/' ? 'home' : page.replace(/^\//, '');

for (const size of sizes) {
  const tab = await browser.newPage({ viewport: { width: size.width, height: size.height } });
  await tab.goto(base + page, { waitUntil: 'networkidle' });
  await tab.evaluate(() => document.fonts.ready);

  await tab.screenshot({ path: `${out}/${slug}-${size.name}-top.png` });

  if (size.name !== 'desktop') {
    await tab.click('[data-menu-button]');
    await tab.screenshot({ path: `${out}/${slug}-${size.name}-menu.png` });
    await tab.click('[data-menu-button]');
  }

  await tab.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await tab.waitForTimeout(300);
  await tab.screenshot({ path: `${out}/${slug}-${size.name}-bottom.png` });
  await tab.close();
}

await browser.close();
console.log(`Screenshots saved in ${out}/`);
