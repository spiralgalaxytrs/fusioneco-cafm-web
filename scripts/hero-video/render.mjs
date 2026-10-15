/**
 * Renders scripts/hero-video/composition.html to the hero background videos in public/videos/.
 *
 *   node scripts/hero-video/render.mjs            # en + ar, all sizes
 *   node scripts/hero-video/render.mjs --preview  # a few stills into scripts/hero-video/.preview/
 *
 * Needs ffmpeg (libx264 + libvpx-vp9) and a Chrome/Chromium that Playwright can launch.
 */
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const outDir = path.join(root, 'public/videos');
const FPS = 30;
// start just after a crossfade so frame 0 (and the poster) is a clean shot; the film loops, so nothing is lost
const START = 0.9;
const WORKERS = Number(process.env.WORKERS ?? 6);
const preview = process.argv.includes('--preview');
const langs = process.argv.includes('--lang') ? [process.argv[process.argv.indexOf('--lang') + 1]] : ['en', 'ar'];

const run = (args, input) =>
    new Promise((resolve, reject) => {
        const p = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: [input ? 'pipe' : 'ignore', 'inherit', 'inherit'] });
        p.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`))));
        if (input) input(p.stdin);
    });

const launch = () => chromium.launch({ channel: process.env.PW_CHANNEL ?? 'chrome', args: ['--allow-file-access-from-files', '--force-color-profile=srgb'] });
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });

for (const lang of langs) {
    await page.goto(`${pathToFileURL(path.join(here, 'composition.html')).href}?lang=${lang}`);
    await page.evaluate(() => window.ready);
    const duration = await page.evaluate(() => window.DURATION);
    const frame = async (t) => {
        await page.evaluate((x) => window.render(x), t);
        return page.screenshot({ type: 'jpeg', quality: 96 });
    };

    if (preview) {
        const dir = path.join(here, '.preview');
        mkdirSync(dir, { recursive: true });
        const times = (process.env.TIMES ?? '0.5,3,4.5,6.2,9,15,22,23.6').split(',').map(Number);
        for (const t of times) {
            writeFileSync(path.join(dir, `${lang}-${t.toFixed(1)}.jpg`), await frame(t));
        }
        console.log(`preview ${lang}: ${times.join(', ')}`);
        continue;
    }

    mkdirSync(outDir, { recursive: true });
    const master = path.join(here, `.master-${lang}.mkv`);
    const total = Math.round(duration * FPS);
    // 1. frames, rendered by several pages in parallel, then a near-lossless master
    const frames = mkdtempSync(path.join(tmpdir(), `hero-${lang}-`));
    let done = 0;
    await Promise.all(Array.from({ length: WORKERS }, async (_, w) => {
        // one browser per worker: background tabs in a shared browser can't be captured
        const br = await launch();
        const pg = await br.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
        await pg.goto(`${pathToFileURL(path.join(here, 'composition.html')).href}?lang=${lang}`);
        await pg.evaluate(() => window.ready);
        for (let i = w; i < total; i += WORKERS) {
            await pg.evaluate((x) => window.render(x), START + i / FPS);
            writeFileSync(path.join(frames, `f${String(i).padStart(5, '0')}.jpg`), await pg.screenshot({ type: 'jpeg', quality: 96 }));
            if (++done % 60 === 0) process.stdout.write(`\r${lang} frame ${done}/${total}`);
        }
        await br.close();
    }));
    process.stdout.write(`\r${lang} frames done            \n`);
    await run(['-framerate', String(FPS), '-i', path.join(frames, 'f%05d.jpg'), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '8', '-pix_fmt', 'yuv420p', master]);
    rmSync(frames, { recursive: true, force: true });

    // 2. web encodes: 1080p for large screens, 720p for phones/tablets; no audio, faststart, loop-friendly GOP
    const base = path.join(outDir, `hero-${lang}`);
    const gop = ['-g', String(FPS * 2), '-keyint_min', String(FPS)];
    for (const [h, crf264, crfVp9, br] of [[1080, 27, 38, '1800k'], [720, 28, 40, '900k']]) {
        const vf = ['-vf', `scale=-2:${h}:flags=lanczos`];
        await run(['-i', master, ...vf, '-an', '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', String(crf264), '-maxrate', br, '-bufsize', `${parseInt(br) * 2}k`, '-pix_fmt', 'yuv420p', ...gop, '-movflags', '+faststart', `${base}-${h}.mp4`]);
        await run(['-i', master, ...vf, '-an', '-c:v', 'libvpx-vp9', '-crf', String(crfVp9), '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', ...gop, `${base}-${h}.webm`]);
    }
    // 3. poster: the first frame (what shows before playback, and for reduced motion / data saver)
    await run(['-i', master, '-frames:v', '1', '-vf', 'scale=1920:-2', '-c:v', 'libwebp', '-quality', '78', `${base}-poster.webp`]);
    console.log(`${lang}: done`);
}

await browser.close();
