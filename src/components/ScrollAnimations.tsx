'use client';

/**
 * Site-wide GSAP + ScrollTrigger scroll animations.
 *
 * Mounted once in the locale layout. After every route render it wires up:
 *
 * Declarative hooks (add these attributes in markup — works in server components too):
 *   data-anim="fade-up | fade-in | slide-start | slide-end | scale | tilt | clip | words | draw | panel"
 *       One element, revealed when it enters the viewport.
 *       `words` animates `[data-anim-word]` children (rendered by the component, never split here).
 *       `draw` grows a line/connector from the inline-start edge.
 *       `panel` is a scrubbed scale-in for CTA panels (section transition).
 *   data-anim-stagger="rise | pop | tilt | slide | alt | fade"
 *       Container: each direct child reveals with a coordinated, batched stagger.
 *   data-anim-children        Long-form content: each direct child reveals in turn (blog body).
 *   data-anim-delay="0.2"     Extra delay in seconds for a single `data-anim` element.
 *   data-anim-hero            Hero content drifts up and fades as the hero scrolls away (scrub).
 *   data-parallax             Image inside a clipping frame: slow vertical drift (scrub).
 *   data-parallax="float"     Framed image without clipping parent: gentle float.
 *   data-parallax="0.15"      Any element: custom vertical speed.
 *   data-parallax-x           Horizontal drift (decorative glows).
 *   data-count                Number counts up from 0 (prefix/suffix/decimals preserved).
 *   data-play-on-view         CSS keyframe animations inside are paused until scrolled into view.
 *   data-anim-skip            Opt a subtree out of the automatic pass below.
 *
 * Automatic pass (covers anything not annotated): section headers (eyebrow → h2 → subtitle)
 * and repeated content — CSS grids, wrapping flex rows, ul/ol — get a short staggered rise.
 * Bullet lists and table rows inside a revealed card cascade in just after it.
 *
 * Guarantees:
 * - Server HTML is untouched; nothing is hidden without JS, under prefers-reduced-motion or in print.
 * - Anything already on screen when the page mounts is left alone (no flash, no layout shift).
 * - Only opacity/transform/clip-path/filter are animated; inline props are cleared afterwards so
 *   component hovers and transitions keep working. Scrubbed effects use the individual `translate`
 *   / `scale` properties via CSS variables, so they never fight component transforms.
 * - Hidden items use opacity (not visibility), so keyboard focus still reaches them; focusing one
 *   scrolls it into view, which reveals it.
 * - Everything is created inside a gsap.matchMedia() context and reverted on route change.
 */
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
}

type Vars = gsap.TweenVars;
type Env = { rtl: boolean; mobile: boolean };

const EASE = 'expo.out';
const START = 'clamp(top 88%)';
const SCOPE = 'main section:not(:first-of-type), main article, footer#site-footer';
const EXCLUDE = 'header, nav, form, dialog, [role="tablist"], [role="dialog"], [aria-hidden="true"], [data-anim-skip]';
const ANNOTATED = '[data-anim], [data-anim-stagger], [data-anim-children]';
const CLEAR = 'opacity,transform,transformOrigin,clipPath,filter,transition,willChange';

/* ---------- presets ---------- */

function single(name: string, env: Env): Vars {
    const dir = env.rtl ? -1 : 1;
    const d = env.mobile ? 0.6 : 1;
    switch (name) {
        case 'fade-in': return { opacity: 0 };
        case 'slide-start': return env.mobile ? { opacity: 0, y: 24 } : { opacity: 0, x: -48 * dir };
        case 'slide-end': return env.mobile ? { opacity: 0, y: 24 } : { opacity: 0, x: 48 * dir };
        case 'scale': return { opacity: 0, scale: 0.9, y: 16 * d };
        case 'tilt': return { opacity: 0, y: 36 * d, rotateX: -10, transformPerspective: 1000, transformOrigin: '50% 100%' };
        case 'clip': return { clipPath: 'inset(18% 6% 18% 6% round 24px)', opacity: 0, scale: 1.04 };
        case 'draw': return { scaleX: 0, transformOrigin: env.rtl ? '100% 50%' : '0% 50%' };
        case 'head': return { opacity: 0, y: 18 * d };
        default: return { opacity: 0, y: 28 * d }; // fade-up
    }
}

function item(name: string, env: Env, i: number): Vars {
    const dir = env.rtl ? -1 : 1;
    const d = env.mobile ? 0.6 : 1;
    switch (name) {
        case 'pop': return { opacity: 0, scale: 0.92, y: 14 * d };
        case 'tilt': return single('tilt', env);
        case 'slide': return env.mobile ? { opacity: 0, y: 16 } : { opacity: 0, x: -28 * dir };
        case 'alt': return env.mobile ? { opacity: 0, y: 24 } : { opacity: 0, x: (i % 2 ? 40 : -40) * dir };
        case 'fade': return { opacity: 0 };
        case 'list': return { opacity: 0, y: 14 * d };
        default: return { opacity: 0, y: 26 * d, scale: 0.98 }; // rise
    }
}

/** Resting values for whatever a preset moved. */
function rest(from: Vars): Vars {
    const to: Vars = {};
    for (const k of Object.keys(from)) {
        if (k === 'opacity' || k === 'scale' || k === 'scaleX' || k === 'scaleY') to[k] = 1;
        else if (k === 'x' || k === 'y' || k === 'rotateX' || k === 'rotate' || k === 'xPercent' || k === 'yPercent') to[k] = 0;
        else if (k === 'clipPath') to.clipPath = 'inset(0% 0% 0% 0% round 0px)';
        else if (k === 'filter') to.filter = 'blur(0px)';
    }
    return to;
}

/* ---------- helpers ---------- */

function eligibleChildren(el: Element): HTMLElement[] {
    return Array.from(el.children).filter((c): c is HTMLElement => {
        if (!(c instanceof HTMLElement) || c.tagName === 'SCRIPT' || c.tagName === 'STYLE' || c.tagName === 'TEMPLATE') return false;
        if (c.getAttribute('aria-hidden') === 'true' || c.hasAttribute('data-anim')) return false;
        const cs = getComputedStyle(c);
        if (cs.display === 'none' || cs.display === 'contents' || cs.position === 'absolute' || cs.position === 'fixed') return false;
        if (cs.display.startsWith('inline') && c.tagName !== 'LI' && c.tagName !== 'A') return false;
        return c.offsetHeight > 0;
    });
}

function isGroup(el: Element): boolean {
    if (el.childElementCount < 2) return false;
    if (el.tagName === 'UL' || el.tagName === 'OL') return true;
    const cs = getComputedStyle(el);
    if (cs.display === 'grid' || cs.display === 'inline-grid') return true;
    return (cs.display === 'flex' || cs.display === 'inline-flex') && cs.flexWrap === 'wrap';
}

const claimed = (el: HTMLElement) => el.dataset.animState != null;
const insideClaimed = (el: Element) => el.parentElement?.closest('[data-anim-state]') != null;

/** Above the trigger line at mount → leave it exactly as rendered. */
function onScreen(el: Element) {
    const r = el.getBoundingClientRect();
    return r.height === 0 || r.top < window.innerHeight * 0.9;
}

function parseCount(text: string) {
    const m = text.match(/^(\D*?)(-?\d[\d,]*(?:\.\d+)?)([\s\S]*)$/);
    if (!m) return null;
    const raw = m[2].replace(/,/g, '');
    const value = parseFloat(raw);
    if (!Number.isFinite(value) || value === 0) return null;
    return { prefix: m[1], value, suffix: m[3], decimals: (raw.split('.')[1] || '').length, commas: m[2].includes(',') };
}

/* ---------- engine ---------- */

function setup(env: Env, ctx: gsap.Context) {
    const root = document.documentElement;
    root.classList.add('fx-ready');

    /** Hide now; `play` brings it to rest on enter. */
    const prime = (el: HTMLElement, from: Vars) => {
        el.dataset.animState = 'pending';
        gsap.set(el, { ...from, transition: 'none', willChange: 'transform, opacity' });
    };

    const play = (targets: HTMLElement[], from: Vars | ((i: number) => Vars), opts: Vars = {}) => {
        targets.forEach((el) => (el.dataset.animState = 'done'));
        const fromFor = typeof from === 'function' ? from : () => from;
        targets.forEach((el, i) => {
            gsap.to(el, {
                ...rest(fromFor(i)),
                duration: 0.9,
                ease: EASE,
                delay: (Number(opts.delay) || 0) + i * (Number(opts.stagger) || 0),
                overwrite: 'auto',
                clearProps: CLEAR,
                onComplete: () => cascade(el),
            });
        });
    };

    /* Lists and table rows inside a revealed card follow it in. */
    const cascadeMap = new WeakMap<HTMLElement, HTMLElement[]>();
    const primeCascade = (el: HTMLElement) => {
        const rows = Array.from(el.querySelectorAll<HTMLElement>('ul > li, ol > li, tbody > tr'))
            .filter((r) => !r.closest(EXCLUDE) && !r.closest('[data-anim]'))
            .slice(0, 14);
        if (!rows.length) return;
        rows.forEach((r) => gsap.set(r, { opacity: 0, y: 10 }));
        cascadeMap.set(el, rows);
    };
    const cascade = (el: HTMLElement) => {
        const rows = cascadeMap.get(el);
        if (!rows) return;
        cascadeMap.delete(el);
        gsap.to(rows, { opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: 0.05, clearProps: 'opacity,transform' });
    };

    /* 1) single elements */
    const singles = (scope: ParentNode) => {
        scope.querySelectorAll<HTMLElement>('[data-anim]').forEach((el) => {
            const name = el.dataset.anim || 'fade-up';
            if (claimed(el) || name === 'panel') return;
            if (onScreen(el)) { el.dataset.animState = 'done'; return; }

            if (name === 'words') {
                const words = Array.from(el.querySelectorAll<HTMLElement>('[data-anim-word]'));
                if (words.length) {
                    el.dataset.animState = 'pending';
                    gsap.set(words, { opacity: 0, yPercent: 70, rotate: env.rtl ? -3 : 3 });
                    ScrollTrigger.create({
                        trigger: el, start: START, once: true,
                        onEnter: () => {
                            el.dataset.animState = 'done';
                            gsap.to(words, { opacity: 1, yPercent: 0, rotate: 0, duration: 0.8, ease: EASE, stagger: 0.045, clearProps: 'opacity,transform' });
                        },
                    });
                    return;
                }
            }

            const from = single(name, env);
            prime(el, from);
            if (el.matches('[data-anim="clip"]')) primeCascade(el);
            ScrollTrigger.create({
                trigger: el, start: START, once: true,
                onEnter: () => play([el], from, { delay: Number(el.dataset.animDelay) || 0 }),
            });
        });
    };

    /* 2) staggered groups */
    const group = (items: HTMLElement[], preset: string, cards: boolean) => {
        const fresh = items.filter((el) => !claimed(el));
        if (!fresh.length) return;
        const live: HTMLElement[] = [];
        fresh.forEach((el) => {
            if (onScreen(el)) el.dataset.animState = 'done';
            else live.push(el);
        });
        if (!live.length) return;
        const index = new Map(fresh.map((el, i) => [el, i] as const));
        live.forEach((el) => {
            prime(el, item(preset, env, index.get(el) ?? 0));
            if (cards) primeCascade(el);
        });
        ScrollTrigger.batch(live, {
            start: START,
            once: true,
            interval: 0.08,
            onEnter: (batch) => {
                const els = batch as HTMLElement[];
                play(els, (i) => item(preset, env, index.get(els[i]) ?? 0), { stagger: Math.min(0.09, 0.5 / els.length) });
            },
        });
    };

    const groups = (scope: ParentNode) => {
        scope.querySelectorAll<HTMLElement>('[data-anim-stagger]').forEach((wrap) => {
            group(eligibleChildren(wrap), wrap.dataset.animStagger || 'rise', true);
        });
        scope.querySelectorAll<HTMLElement>('[data-anim-children]').forEach((wrap) => {
            const kids = eligibleChildren(wrap);
            kids.forEach((k) => {
                if (claimed(k) || onScreen(k)) { k.dataset.animState ??= 'done'; return; }
                prime(k, item('list', env, 0));
                primeCascade(k);
                ScrollTrigger.create({ trigger: k, start: START, once: true, onEnter: () => play([k], item('list', env, 0)) });
            });
        });
    };

    /* 3) automatic pass */
    const auto = () => {
        document.querySelectorAll<HTMLElement>(SCOPE).forEach((scope) => {
            if (scope.closest('[data-anim-skip]')) return;

            const head = (el: HTMLElement | null) => {
                if (!el || claimed(el) || el.closest(EXCLUDE) || el.closest(ANNOTATED) || insideClaimed(el)) return;
                if (onScreen(el)) { el.dataset.animState = 'done'; return; }
                const from = single('head', env);
                prime(el, from);
                ScrollTrigger.create({ trigger: el, start: START, once: true, onEnter: () => play([el], from) });
            };

            scope.querySelectorAll<HTMLElement>('h2, .eyebrow, .section-title, .section-subtitle').forEach((h) => {
                if (h.tagName === 'H2') {
                    const prev = h.previousElementSibling as HTMLElement | null;
                    const next = h.nextElementSibling as HTMLElement | null;
                    if (prev && (prev.tagName === 'SPAN' || prev.tagName === 'P') && (prev.textContent?.length ?? 99) < 60) head(prev);
                    head(h);
                    if (next && next.tagName === 'P') head(next);
                } else head(h);
            });

            scope.querySelectorAll<HTMLElement>('div, ul, ol').forEach((el) => {
                if (el.closest(EXCLUDE) || el.closest(ANNOTATED) || el.querySelector(ANNOTATED) || insideClaimed(el) || claimed(el)) return;
                if (!isGroup(el)) return;
                const kids = eligibleChildren(el);
                if (kids.length < 2) return;
                const list = el.tagName === 'UL' || el.tagName === 'OL';
                group(kids, list ? 'list' : 'rise', !list);
            });
        });
    };

    /* 4) scrubbed effects — CSS variables feed `translate` / `scale`, never `transform` */
    const scrubbed = new WeakSet<Element>();
    const scrubs = () => {
        const k = env.mobile ? 0.5 : 1;

        document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
            if (scrubbed.has(el)) return;
            scrubbed.add(el);
            const mode = el.dataset.parallax;
            const speed = mode && !Number.isNaN(Number(mode)) ? Number(mode) : null;
            const trigger = mode === '' || mode === undefined ? el.parentElement ?? el : el;
            let from: Vars, to: Vars;
            if (speed != null) { from = { '--fx-y': `${speed * 120 * k}px` }; to = { '--fx-y': `${-speed * 120 * k}px` }; }
            else if (mode === 'float') { from = { '--fx-y': `${20 * k}px` }; to = { '--fx-y': `${-20 * k}px` }; }
            else { gsap.set(el, { '--fx-s': 1.1 }); from = { '--fx-y': '-4%' }; to = { '--fx-y': '4%' }; }
            gsap.fromTo(el, from, { ...to, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
        });

        document.querySelectorAll<HTMLElement>('[data-parallax-x]').forEach((el) => {
            if (scrubbed.has(el)) return;
            scrubbed.add(el);
            gsap.fromTo(el, { '--fx-x': `${-60 * k}px` }, {
                '--fx-x': `${60 * k}px`, ease: 'none',
                scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
            });
        });

        document.querySelectorAll<HTMLElement>('[data-anim-hero]').forEach((el) => {
            if (scrubbed.has(el)) return;
            scrubbed.add(el);
            const hero = el.closest('section') ?? el;
            gsap.to(el, {
                '--fx-y': `${-70 * k}px`, opacity: 0.35, ease: 'none',
                scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.5 },
            });
        });

        document.querySelectorAll<HTMLElement>('[data-anim="panel"]').forEach((el) => {
            if (scrubbed.has(el)) return;
            scrubbed.add(el);
            gsap.fromTo(el, { '--fx-s': env.mobile ? 0.96 : 0.9, '--fx-y': '40px', opacity: 0.4 }, {
                '--fx-s': 1, '--fx-y': '0px', opacity: 1, ease: 'none',
                scrollTrigger: { trigger: el, start: 'top bottom', end: 'clamp(top 55%)', scrub: 0.6 },
            });
        });

        document.querySelectorAll<HTMLElement>('[data-play-on-view]').forEach((el) => {
            if (scrubbed.has(el)) return;
            scrubbed.add(el);
            ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => (el.dataset.inView = '') });
        });
    };

    /* 5) counters */
    const counters = () => {
        document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
            if (el.dataset.countState) return;
            el.dataset.countState = 'done';
            const c = parseCount(el.textContent?.trim() ?? '');
            if (!c || onScreen(el)) return;
            const original = el.textContent;
            const fmt = (v: number) => {
                const n = v.toFixed(c.decimals);
                return c.commas ? Number(n).toLocaleString('en-US', { minimumFractionDigits: c.decimals }) : n;
            };
            const state = { v: 0 };
            ScrollTrigger.create({
                trigger: el, start: START, once: true,
                onEnter: () => gsap.fromTo(state, { v: 0 }, {
                    v: c.value, duration: 1.8, ease: 'power3.out',
                    onUpdate: () => (el.textContent = `${c.prefix}${fmt(state.v)}${c.suffix}`),
                    onComplete: () => (el.textContent = original),
                }),
            });
            // restore the real text if the context reverts mid-count
            ctx.add(() => () => { el.textContent = original; });
        });
    };

    const scan = () => ctx.add(() => {
        const main = document.querySelector('main');
        const footer = document.getElementById('site-footer');
        [main, footer].forEach((s) => { if (s) { singles(s); groups(s); } });
        auto();
        scrubs();
        counters();
    });

    scan();

    // late content (client components rendering after mount, Suspense swaps)
    let queued = 0;
    const mo = new MutationObserver((records) => {
        if (!records.some((r) => Array.from(r.addedNodes).some((n) => n.nodeType === 1))) return;
        if (queued) return;
        queued = window.setTimeout(() => { queued = 0; scan(); ScrollTrigger.refresh(); }, 150);
    });
    const main = document.querySelector('main');
    if (main) mo.observe(main, { childList: true, subtree: true });

    // lazy images / fonts change page height → recompute trigger positions
    let refreshT = 0;
    const ro = new ResizeObserver(() => {
        clearTimeout(refreshT);
        refreshT = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    ro.observe(document.body);

    return () => {
        mo.disconnect();
        ro.disconnect();
        clearTimeout(queued);
        clearTimeout(refreshT);
        root.classList.remove('fx-ready');
        // never leave anything hidden or half-way across navigations
        document.querySelectorAll<HTMLElement>('[data-anim-state], [data-count-state]').forEach((el) => {
            delete el.dataset.animState;
            delete el.dataset.countState;
        });
        document.querySelectorAll<HTMLElement>('[data-play-on-view]').forEach((el) => (el.dataset.inView = ''));
    };
}

export default function ScrollAnimations() {
    const pathname = usePathname();

    useEffect(() => {
        const mm = gsap.matchMedia();
        let raf = 0;
        let idle = 0;
        // Start only once the page has hydrated: streamed/Suspense segments hydrate after this
        // layout effect, and touching their DOM earlier would cause hydration mismatches.
        const start = () => {
            idle = typeof window.requestIdleCallback === 'function'
                ? window.requestIdleCallback(init, { timeout: 400 })
                : setTimeout(init, 60) as unknown as number;
        };
        const init = () => mm.add(
            { motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 767px)' },
            (ctx) => {
                if (!ctx.conditions?.motion) return;
                const env: Env = { rtl: document.documentElement.dir === 'rtl', mobile: !!ctx.conditions.mobile };
                let teardown: (() => void) | undefined;
                // wait two frames so layout (fonts, computed styles, rects) has settled
                raf = requestAnimationFrame(() => {
                    raf = requestAnimationFrame(() => ctx.add(() => { teardown = setup(env, ctx); }));
                });
                return () => {
                    cancelAnimationFrame(raf);
                    teardown?.();
                };
            },
        );
        if (document.readyState === 'complete') start();
        else window.addEventListener('load', start, { once: true });
        return () => {
            window.removeEventListener('load', start);
            if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle);
            clearTimeout(idle);
            cancelAnimationFrame(raf);
            mm.revert();
        };
    }, [pathname]);

    return null;
}
