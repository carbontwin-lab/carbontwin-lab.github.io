// Draws the link-preview pictures (assets/og/, 1200 x 630) from the titles in pages.mjs. Needs Playwright and internet for the font.
// Run after changing a "card" text: node tools/og.mjs
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { PAGES } from './pages.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('..', import.meta.url), b64 = f => readFileSync(new URL(f, root)).toString('base64');
const back = { home: 'plant', cipher: 'towers', cbam: 'plant-twin', footprint: 'plant', calculator: 'plant-twin', allocation: 'towers' }, mark = b64('assets/mark.svg');
mkdirSync(new URL('assets/og/', root), { recursive: true });
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const p of Object.values(PAGES)) for (const l of ['en', 'es', 'fa']) {
  const fa = l === 'fa';
  await page.setContent(`<html lang="${l}" dir="${fa ? 'rtl' : 'ltr'}"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Vazirmatn:wght@400..700&display=block"><style>
    *{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#000;color:#f5f5f7;font-family:Inter,Vazirmatn;overflow:hidden;position:relative}
    .b{position:absolute;left:0;bottom:0;width:1200px;height:400px;object-fit:cover;object-position:50% 40%;-webkit-mask:linear-gradient(transparent,#000 35%)}
    .n{position:absolute;top:44px;${fa ? 'right' : 'left'}:64px;display:flex;gap:14px;align-items:center;font-size:30px;font-weight:600;direction:ltr}
    h1{position:absolute;top:112px;inset-inline:64px;font-size:${fa ? 60 : 62}px;line-height:${fa ? 1.4 : 1.08};font-weight:600;letter-spacing:${fa ? 0 : '-.022em'};text-wrap:balance;text-shadow:0 0 30px #000}
    ${fa ? 'body{font-family:Vazirmatn,Inter}' : ''}</style>
    <img class="b" src="data:image/webp;base64,${b64(`assets/img/${back[p.picture]}.webp`)}"><div class="n"><img width="40" height="40" src="data:image/svg+xml;base64,${mark}">CarbonPortrait</div><h1>${p[l].card.replace('-', '&#8209;')}</h1></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`assets/og/${p.picture}-${l}.jpg`, root).pathname, type: 'jpeg', quality: 82 });
}
await page.setViewportSize({ width: 512, height: 512 });
await page.setContent(`<style>*{margin:0}</style><img width="512" height="512" src="data:image/svg+xml;base64,${b64('assets/logo.svg')}">`);
await page.screenshot({ path: new URL('assets/logo-512.png', root).pathname });
await browser.close();
