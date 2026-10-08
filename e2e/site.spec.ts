import { test, expect, type Page } from '@playwright/test';
import { getAllSolutionSlugs } from '../src/data/solutions';
import { getAllIndustrySlugs } from '../src/data/industries';
import { getAllLocationSlugs } from '../src/data/locations';
import { getAllBlogSlugs } from '../src/data/blog-posts';

const ROUTES = [
    '/', '/solutions', '/industries', '/about', '/pricing', '/contact', '/book-demo', '/blog',
    ...getAllSolutionSlugs().map((s) => `/solutions/${s}`),
    ...getAllIndustrySlugs().map((s) => `/industries/${s}`),
    ...getAllLocationSlugs().map((s) => `/${s}`),
    ...getAllBlogSlugs().slice(0, 3).map((s) => `/blog/${s}`),
    '/ar', '/ar/solutions/cafm-software', '/ar/industries/shopping-malls',
];

const VIEWPORTS = {
    desktop: { width: 1440, height: 900 },
    laptop: { width: 1280, height: 800 },
    tablet: { width: 1024, height: 768 },
    tabletPortrait: { width: 768, height: 1024 },
    mobileL: { width: 430, height: 932 },
    mobile: { width: 390, height: 844 },
    mobileS: { width: 375, height: 667 },
};

/** Collects console errors and failed same-origin requests while a page is used. */
function watch(page: Page) {
    const errors: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('response', (r) => {
        const url = r.url();
        if (url.startsWith('http://localhost') && r.status() >= 400 && !url.includes('/nope')) errors.push(`${r.status()} ${url}`);
    });
    page.on('requestfailed', (r) => {
        const url = r.url();
        // aborted prefetches / RSC requests during navigation are not failures
        if (url.startsWith('http://localhost') && !/_rsc=|ERR_ABORTED/.test(`${url} ${r.failure()?.errorText}`)) errors.push(`failed ${url} ${r.failure()?.errorText}`);
    });
    return errors;
}

/** Scroll through the page so lazy images load and scroll reveals fire. */
async function scrollThrough(page: Page) {
    await page.evaluate(async () => {
        const step = window.innerHeight * 0.8;
        for (let y = 0; y < document.body.scrollHeight; y += step) {
            window.scrollTo({ top: y, behavior: 'instant' });
            await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 400));
    });
}

async function pageChecks(page: Page) {
    return page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const overflowX = document.documentElement.scrollWidth - vw;
        // elements that stick out past the viewport (ignoring clipped/marquee content)
        const offenders = Array.from(document.querySelectorAll<HTMLElement>('main *, header *, footer *'))
            .filter((el) => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 || r.right <= vw + 1) return false;
                let p: HTMLElement | null = el.parentElement;
                while (p) {
                    const o = getComputedStyle(p).overflowX;
                    if (o === 'hidden' || o === 'auto' || o === 'scroll' || o === 'clip') return false;
                    p = p.parentElement;
                }
                return true;
            })
            .slice(0, 5)
            .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
        const imgs = Array.from(document.images);
        const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
        const noAlt = imgs.filter((i) => !i.hasAttribute('alt')).map((i) => i.src);
        const stretched = imgs.filter((i) => {
            if (!i.naturalWidth || !i.clientWidth || getComputedStyle(i).objectFit !== 'fill') return false;
            const a = i.naturalWidth / i.naturalHeight;
            const b = i.clientWidth / i.clientHeight;
            return Math.abs(a - b) / a > 0.03;
        }).map((i) => i.src);
        const fonts = new Set<string>();
        document.querySelectorAll('h1, h2, h3, p, a, button, li').forEach((el) => fonts.add(getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim()));
        return {
            overflowX,
            offenders,
            broken,
            noAlt,
            stretched,
            h1: document.querySelectorAll('h1').length,
            fonts: Array.from(fonts),
        };
    });
}

test.describe('route sweep', () => {
    for (const route of ROUTES) {
        test(`desktop ${route}`, async ({ page }) => {
            const errors = watch(page);
            await page.setViewportSize(VIEWPORTS.desktop);
            const res = await page.goto(route, { waitUntil: 'networkidle' });
            expect(res?.status()).toBe(200);
            await scrollThrough(page);
            const c = await pageChecks(page);
            expect.soft(c.h1, 'exactly one h1').toBe(1);
            expect.soft(c.broken, 'broken images').toEqual([]);
            expect.soft(c.noAlt, 'images without alt').toEqual([]);
            expect.soft(c.stretched, 'stretched images').toEqual([]);
            expect.soft(c.overflowX, `horizontal overflow ${c.offenders.join(' | ')}`).toBeLessThanOrEqual(0);
            expect.soft(c.fonts.filter((f) => !/^(Inter|Noto Sans Arabic|ui-monospace|__)/.test(f) && !/Inter|Noto/.test(f)), 'unexpected fonts').toEqual([]);
            expect(errors).toEqual([]);
        });
    }
});

test.describe('responsive overflow', () => {
    const KEY = ['/', '/solutions', '/industries', '/solutions/cafm-software', '/solutions/digital-twin', '/industries/hospitals-healthcare', '/about', '/pricing', '/contact', '/book-demo', '/blog', '/uae'];
    for (const [name, vp] of Object.entries(VIEWPORTS)) {
        test(`${name} ${vp.width}px`, async ({ page }) => {
            await page.setViewportSize(vp);
            const problems: string[] = [];
            for (const route of KEY) {
                await page.goto(route, { waitUntil: 'networkidle' });
                await scrollThrough(page);
                const c = await pageChecks(page);
                if (c.overflowX > 0) problems.push(`${route}: overflow ${c.overflowX}px ${c.offenders.join(' | ')}`);
                if (c.broken.length) problems.push(`${route}: broken ${c.broken.join(', ')}`);
            }
            expect(problems).toEqual([]);
        });
    }
});

test.describe('functional', () => {
    test('404 for unknown routes', async ({ page }) => {
        for (const r of ['/nope', '/solutions/nope', '/industries/nope', '/blog/nope']) {
            const res = await page.goto(r);
            expect(res?.status(), r).toBe(404);
        }
    });

    test('desktop dropdowns and client-side navigation with transitions', async ({ page }) => {
        const errors = watch(page);
        await page.setViewportSize(VIEWPORTS.desktop);
        await page.goto('/', { waitUntil: 'networkidle' });
        await page.getByRole('button', { name: 'Solutions' }).click();
        await expect(page.locator('#solutions-menu')).toBeVisible();
        await page.locator('#solutions-menu').getByRole('link', { name: /Digital Twin/ }).click();
        await page.waitForURL('**/solutions/digital-twin');
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Digital Twin');
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        expect(await page.evaluate(() => window.scrollY)).toBeLessThan(5);

        // related solution → another slug (same dynamic route)
        await page.locator('#use-cases').getByRole('link').last().click();
        await page.waitForURL(/\/solutions\/(?!digital-twin)/);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

        await page.getByRole('button', { name: 'Industries' }).click();
        await page.locator('#industries-menu').getByRole('link', { name: /Shopping Malls/ }).click();
        await page.waitForURL('**/industries/shopping-malls');
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Shopping Malls');

        // industry → related solution
        await page.locator('#challenges').getByRole('link').first().click();
        await page.waitForURL('**/solutions/**');
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

        await page.goBack();
        await page.waitForURL('**/industries/shopping-malls');
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        expect(errors).toEqual([]);
    });

    test('platform tabs: click and keyboard', async ({ page }) => {
        await page.goto('/solutions', { waitUntil: 'networkidle' });
        const tabs = page.getByRole('tablist', { name: 'Platform parts' });
        await tabs.getByRole('tab', { name: /Digital twin/ }).click();
        await expect(page.getByRole('tabpanel')).toContainText('3D model');
        await page.keyboard.press('ArrowDown');
        await expect(tabs.getByRole('tab', { selected: true })).toContainText('Linking assets');
    });

    test('mobile menu opens, navigates, closes', async ({ page }) => {
        const errors = watch(page);
        await page.setViewportSize(VIEWPORTS.mobile);
        await page.goto('/', { waitUntil: 'networkidle' });
        await page.locator('#mobile-menu-toggle').click();
        await expect(page.locator('#mobile-menu')).toBeVisible();
        await page.locator('#mobile-menu').getByRole('link', { name: /Permit to Work/ }).click();
        await page.waitForURL('**/solutions/permit-to-work');
        await expect(page.locator('#mobile-menu-toggle')).toHaveAttribute('aria-expanded', 'false');
        await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
        expect(errors).toEqual([]);
    });

    test('scroll progress bar tracks the page', async ({ page }) => {
        await page.goto('/solutions/cafm-software', { waitUntil: 'networkidle' });
        const scale = () => page.evaluate(() => {
            const el = document.querySelector('header [class*="progress"]') as HTMLElement;
            return new DOMMatrix(getComputedStyle(el).transform).a;
        });
        expect(await scale()).toBeLessThan(0.02);
        await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
        await expect.poll(scale, { timeout: 3000 }).toBeGreaterThan(0.97);
        // and it sits inside the header without adding height
        const box = await page.locator('header [class*="progress"]').boundingBox();
        expect(box!.height).toBeLessThanOrEqual(3);
    });

    test('forms have labelled fields', async ({ page }) => {
        for (const r of ['/contact', '/book-demo']) {
            await page.goto(r);
            const unlabeled = await page.evaluate(() =>
                Array.from(document.querySelectorAll('form input, form select, form textarea'))
                    .filter((el) => !(el as HTMLInputElement).labels?.length && !el.getAttribute('aria-label'))
                    .map((el) => el.id),
            );
            expect(unlabeled, r).toEqual([]);
        }
    });

    test('reduced motion: content visible without scrolling animations', async ({ browser }) => {
        const ctx = await browser.newContext({ reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.goto('/', { waitUntil: 'networkidle' });
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
        await page.waitForTimeout(300);
        const hidden = await page.evaluate(() =>
            Array.from(document.querySelectorAll('main h2, main h3, main p')).filter((el) => Number(getComputedStyle(el).opacity) < 0.99).length,
        );
        expect(hidden).toBe(0);
        await ctx.close();
    });
});

test.describe('screenshots', () => {
    // Settled layout for review: no scroll reveals mid-flight, no scrubbed hero fade.
    test.use({ contextOptions: { reducedMotion: 'reduce' } });
    const SHOTS = ['/', '/solutions', '/industries', '/solutions/iot-energy-management', '/industries/hotels-hospitality', '/about'];
    for (const vp of ['desktop', 'tablet', 'mobile'] as const) {
        for (const route of SHOTS) {
            test(`${vp} ${route}`, async ({ page }) => {
                await page.setViewportSize(VIEWPORTS[vp]);
                await page.goto(route, { waitUntil: 'networkidle' });
                await scrollThrough(page);
                await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
                await page.waitForTimeout(500);
                const name = route === '/' ? 'home' : route.slice(1).replace(/\//g, '_');
                await page.screenshot({ path: `qa-screenshots/${vp}-${name}.png`, fullPage: true });
            });
        }
    }
});

test.describe('hero slider', () => {
    test('dots switch slides and only the active slide is exposed', async ({ page }) => {
        await page.goto('/', { waitUntil: 'networkidle' });
        const slider = page.getByRole('region', { name: 'FusionEco product views' });
        await slider.getByRole('button', { name: /Show slide 3/ }).click();
        await expect(slider.getByRole('button', { name: /Show slide 3/ })).toHaveAttribute('aria-current', 'true');
        const visible = await page.locator('[aria-roledescription="slide"][aria-hidden="false"]').count();
        expect(visible).toBe(1);
        // headline is real text, above the fold on mobile too
        await page.setViewportSize({ width: 375, height: 667 });
        await page.goto('/?fresh=1', { waitUntil: 'networkidle' });
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
    });
});

test.describe('arabic localisation', () => {
    const AR = ['/ar', '/ar/solutions', '/ar/solutions/cafm-software', '/ar/solutions/ai-agents', '/ar/industries', '/ar/industries/shopping-malls', '/ar/about', '/ar/pricing', '/ar/book-demo', '/ar/blog', '/ar/blog/smart-building-management-guide-gcc', '/ar/uae'];
    // Product names, protocols and standards stay in Latin script by design.
    const ALLOW = /^(FusionEco|CAFM|BMS|IoT|HVAC|AHU|CCTV|NVR|DVR|UPS|SLA|QR|AI|PPM|COBie|BIM|IFC|BACnet|Modbus|KNX|MQTT|API|OPC-UA|LoRaWAN|WiFi|ONVIF|LEED|WELL|CO2|CSRD|ESRS|NORA|Flow|FU|OCR|AMC|ISO|PTW|C2O|FM|DT|MEP|Excel|CSV|Fusion|Eco|Technologies|AI|Planon|Archibus|Eptura|IWMS|SaaS|ERP|Fortune|Hikvision|Dahua|Axis|Google|Sheets|PowerPoint|PDF|GPS|Computer-Aided|Facility|Management)$/;
    for (const route of AR) {
        test(`no untranslated English on ${route}`, async ({ page }) => {
            await page.goto(route, { waitUntil: 'domcontentloaded' });
            expect(await page.getAttribute('html', 'dir')).toBe('rtl');
            const texts = await page.evaluate(() => {
                const out: string[] = [];
                const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
                while (w.nextNode()) {
                    const el = w.currentNode.parentElement;
                    if (!el || el.closest('script,style,svg,[aria-hidden="true"]')) continue;
                    const t = w.currentNode.textContent?.trim();
                    if (t) out.push(t);
                }
                document.querySelectorAll('[alt],[aria-label],[placeholder]').forEach((e) =>
                    ['alt', 'aria-label', 'placeholder'].forEach((a) => { const v = e.getAttribute(a); if (v) out.push(v); }));
                return out;
            });
            const english = texts.filter((t) => {
                let run = 0;
                for (const word of t.split(/\s+/)) {
                    const w = word.replace(/[.,:;!?()"“”·—–/-]+/g, '');
                    run = /^[A-Za-z][A-Za-z'’&]*$/.test(w) && !ALLOW.test(w) ? run + 1 : 0;
                    if (run >= 3) return true;
                }
                return false;
            });
            expect(english).toEqual([]);
        });
    }
});
