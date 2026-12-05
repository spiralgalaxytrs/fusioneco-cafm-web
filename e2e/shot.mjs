// Usage: node e2e/shot.mjs <path> <width> <out-prefix> [height]
import { chromium } from '@playwright/test';
import sharp from 'sharp';
const [route, w, out, h = '900'] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, reducedMotion: 'reduce' });
const p = await ctx.newPage();
await p.goto(`http://localhost:3457${route.replace(/^[A-Z]:.*?Git/, '')}`, { waitUntil: 'load', timeout: 120000 });
await p.waitForTimeout(2500);
const total = await p.evaluate(() => document.documentElement.scrollHeight);
const slices = [];
for (let y = 0; y < total; y += +h) {
    await p.evaluate((t) => window.scrollTo({ top: t, behavior: 'instant' }), y);
    await p.waitForTimeout(900);
    if (y > 0) await p.addStyleTag({ content: 'header{visibility:hidden!important}' }).catch(() => {});
    slices.push(await p.screenshot());
}
await b.close();
const full = await sharp({ create: { width: +w, height: +h * slices.length, channels: 3, background: '#fff' } })
    .composite(slices.map((input, i) => ({ input, top: i * +h, left: 0 }))).png().toBuffer();
// split into chunks of ~1800px for viewing
const H = +h * slices.length; const chunk = 1800; let n = 0;
for (let y = 0; y < H; y += chunk) { await sharp(full).extract({ left: 0, top: y, width: +w, height: Math.min(chunk, H - y) }).png().toFile(`${out}-${n++}.png`); }
console.log('total', total, 'chunks', n);
