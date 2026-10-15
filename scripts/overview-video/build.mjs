/**
 * Builds the 30 s FusionEco overview film from real 4K stock footage + the UI overlays in overlays.html.
 *
 *   node scripts/overview-video/build.mjs            # download clips (cached), render overlays, encode
 *   node scripts/overview-video/build.mjs --preview  # stills only, into scripts/overview-video/.preview/
 *
 * Shots are composited one by one, then crossfaded, so a 4K build fits in ~4 GB of RAM.
 * Footage: Mixkit (https://mixkit.co/license/#videoFree) — free for commercial use, no attribution required.
 * Outputs: the 3840x2160 master in .clips/master-2160.mp4 (git-ignored, too big for GitHub), and the hero
 * web encodes in public/videos/: overview-2160.mp4 / overview-1080.mp4 / overview-720.mp4 + overview-poster.webp.
 * Needs ffmpeg (libx264, libwebp) and a Chrome that Playwright can launch.
 */
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const outDir = path.join(root, 'public/videos');
const cache = path.join(here, '.clips');
const preview = process.argv.includes('--preview');

const W = 3840, H = 2160, FPS = 30;
const SCENE = 5.5;  // seconds per shot
const XF = 0.6;     // crossfade; 6 × 5.5 − 5 × 0.6 = 30 s

// mixkit id, start offset (s), mirror so the subject sits left of the UI cards
const SHOTS = [
    { id: 41541, ss: 2, flip: false }, // aerial city with solar roofs — intro
    { id: 2235, ss: 2, flip: false },  // machinery close-up — asset alarm
    { id: 1442, ss: 1.5, flip: true }, // site worker on the phone — voice work order
    { id: 4705, ss: 4, flip: true },   // technician with checklist — permit to work
    { id: 49845, ss: 12, flip: false }, // glass towers at dusk — energy KPIs (from 12 s: no brand signage in frame)
    { id: 49846, ss: 12, flip: false }, // city at night — end card
];

const run = (cmd, args) =>
    new Promise((resolve, reject) => {
        const p = spawn(cmd, args, { stdio: ['ignore', 'inherit', 'inherit'] });
        p.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))));
    });
const ff = (args) => run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
// encode to a temp file beside the target, then rename, so an interrupted run never leaves a broken video in public/
const ffTo = async (args, out) => {
    const tmp = path.join(path.dirname(out), `.tmp-${path.basename(out)}`);
    await ff([...args, tmp]);
    renameSync(tmp, out);
};

// 1. footage
mkdirSync(cache, { recursive: true });
for (const { id } of SHOTS) {
    const file = path.join(cache, `${id}.mp4`);
    if (existsSync(file)) continue;
    console.log(`download ${id}`);
    await run('curl', ['-sSfL', '-A', 'Mozilla/5.0', '-o', file, `https://assets.mixkit.co/videos/${id}/${id}-2160.mp4`]);
}

// 2. overlay layers, transparent PNG at 3840x2160
const layers = path.join(cache, 'layers');
mkdirSync(layers, { recursive: true });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'chrome', args: ['--allow-file-access-from-files', '--force-color-profile=srgb'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
for (let i = 0; i < SHOTS.length; i++) {
    for (const layer of ['caption', 'cards']) {
        await page.goto(`${pathToFileURL(path.join(here, 'overlays.html')).href}?scene=${i}&layer=${layer}`);
        await page.evaluate(() => window.ready);
        writeFileSync(path.join(layers, `${i}-${layer}.png`), await page.screenshot({ omitBackground: true }));
    }
}
await browser.close();

// 3. composite each shot on its own (keeps memory low at 4K): grade, slide/fade its layers in
const grade = 'eq=contrast=1.05:saturation=0.9:gamma=0.97,colorbalance=rs=-0.03:bs=0.03:rm=-0.02:bm=0.02';
const shotFiles = [];
for (let i = 0; i < SHOTS.length; i++) {
    const { id, ss, flip } = SHOTS[i];
    const file = path.join(cache, `shot-${i}.mkv`);
    shotFiles.push(file);
    console.log(`shot ${i + 1}/${SHOTS.length}`);
    const graph = [
        `[0:v]fps=${FPS},scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H},${flip ? 'hflip,' : ''}${grade},setpts=PTS-STARTPTS[b]`,
        // caption in at 0.4 s, cards at 0.9 s: 0.6 s fade with a 40 px rise
        `[1:v]format=rgba,fade=in:st=0.4:d=0.6:alpha=1[c]`,
        `[2:v]format=rgba,fade=in:st=0.9:d=0.6:alpha=1[k]`,
        `[b][c]overlay=x=0:y='40*max(0,1-max(0,t-0.4)/0.6)':eval=frame[bc]`,
        `[bc][k]overlay=x=0:y='40*max(0,1-max(0,t-0.9)/0.6)':eval=frame,format=yuv420p[out]`,
    ];
    await ff(['-threads', '6',
        '-ss', String(ss), '-t', String(SCENE), '-i', path.join(cache, `${id}.mp4`),
        '-loop', '1', '-t', String(SCENE), '-framerate', String(FPS), '-i', path.join(layers, `${i}-caption.png`),
        '-loop', '1', '-t', String(SCENE), '-framerate', String(FPS), '-i', path.join(layers, `${i}-cards.png`),
        '-filter_complex', graph.join(';'), '-map', '[out]', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '10', file]);
}

// 4. crossfade the shots
const inputs = shotFiles.flatMap((f) => ['-i', f]);
const graph = [];
let last = '0:v';
for (let i = 1; i < SHOTS.length; i++) {
    const out = i === SHOTS.length - 1 ? 'out' : `x${i}`;
    graph.push(`[${last}][${i}:v]xfade=transition=fade:duration=${XF}:offset=${(i * (SCENE - XF)).toFixed(2)}[${out}]`);
    last = out;
}

if (preview) {
    const dir = path.join(here, '.preview');
    mkdirSync(dir, { recursive: true });
    await ff([...inputs, '-filter_complex', `${graph.join(';')};[out]fps=1/2.5,scale=1280:-2[p]`, '-map', '[p]', path.join(dir, 'f%02d.jpg')]);
    console.log(`preview stills in ${dir}`);
    process.exit(0);
}

// 4K master stays in the git-ignored cache: too big for git (GitHub limit 100 MB) and not served by the site
const master = path.join(cache, 'master-2160.mp4');
console.log('encode master 3840x2160');
await ffTo(['-threads', '8', ...inputs, '-filter_complex', graph.join(';'), '-map', '[out]', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16',
    '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'], master);

// 5. hero web encodes: no audio, faststart, loop-friendly GOP
const gop = ['-g', String(FPS * 2), '-keyint_min', String(FPS)];
for (const [h, crf, br] of [[2160, 21, '9000k'], [1080, 22, '4500k'], [720, 23, '2200k']]) {
    console.log(`encode ${h}p`);
    await ffTo(['-i', master, '-vf', `scale=-2:${h}:flags=lanczos`, '-an', '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', String(crf),
        '-maxrate', br, '-bufsize', `${parseInt(br) * 2}k`, '-pix_fmt', 'yuv420p', ...gop, '-movflags', '+faststart'], path.join(outDir, `overview-${h}.mp4`));
}
await ff(['-i', master, '-frames:v', '1', '-vf', 'scale=1920:-2', '-c:v', 'libwebp', '-quality', '80', path.join(outDir, 'overview-poster.webp')]);
console.log('done');
