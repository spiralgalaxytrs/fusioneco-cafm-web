// Review captures: viewport-sized slices stitched vertically (avoids Chrome full-page raster gaps).
// Usage: node e2e/capture.mjs <route> <width> <height> <out.png>
import { chromium } from '@playwright/test';
const [route, w, h, out] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, reducedMotion: 'reduce' });
const p = await ctx.newPage();
await p.goto(`http://localhost:${process.env.QA_PORT ?? 3457}${route}`, { waitUntil: 'networkidle' });
const total = await p.evaluate(() => document.documentElement.scrollHeight);
const slices = [];
for (let y = 0; y < total; y += +h) {
    await p.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    await p.waitForTimeout(250);
    if (y > 0) await p.addStyleTag({ content: 'header{visibility:hidden!important}' }).catch(() => {});
    slices.push(await p.screenshot());
}
await b.close();
const { default: sharp } = await import('sharp').catch(() => ({ default: null }));
if (!sharp) { slices.forEach((buf, i) => import('fs').then((fs) => fs.writeFileSync(out.replace('.png', `-${i}.png`), buf))); }
else {
    const height = +h * slices.length;
    await sharp({ create: { width: +w, height, channels: 3, background: '#fff' } })
        .composite(slices.map((input, i) => ({ input, top: i * +h, left: 0 })))
        .png().toFile(out);
}
console.log(out, slices.length);
