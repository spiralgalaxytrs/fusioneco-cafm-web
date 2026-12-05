'use client';

import { useEffect, useRef } from 'react';

/**
 * Decorative homepage effects only (no content, no logic):
 *  - top scroll-progress bar
 *  - pointer spotlight on cards (sets --mx / --my CSS vars)
 *  - subtle parallax: any `[data-parallax="0.12"]` element gets `--py` (px) from its distance to the
 *    viewport centre; the element's CSS decides how to use it (see Ref.module.css). Off for reduced
 *    motion and on small screens.
 *  - magnetic pull on `.ref-ghost` / primary buttons inside the hero
 */
export default function HomeFx() {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const bar = barRef.current;
        let raf = 0;
        const update = () => {
            raf = 0;
            if (!bar) return;
            const h = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const par = Array.from(document.querySelectorAll<HTMLElement>('.home-polish [data-parallax]'));
        let parRaf = 0;
        const parallax = () => {
            parRaf = 0;
            if (reduce || window.innerWidth < 720) {
                par.forEach((el) => el.style.removeProperty('--py'));
                return;
            }
            const vh = window.innerHeight;
            par.forEach((el) => {
                const r = el.parentElement?.getBoundingClientRect() ?? el.getBoundingClientRect();
                if (r.bottom < -200 || r.top > vh + 200) return;
                const speed = parseFloat(el.dataset.parallax ?? '0') || 0;
                const dist = r.top + r.height / 2 - vh / 2;
                el.style.setProperty('--py', `${(-dist * speed).toFixed(1)}px`);
            });
        };
        const onParScroll = () => { if (!parRaf) parRaf = requestAnimationFrame(parallax); };
        parallax();
        window.addEventListener('scroll', onParScroll, { passive: true });
        window.addEventListener('resize', onParScroll);

        const onMove = (e: PointerEvent) => {
            const mag = (e.target as HTMLElement | null)?.closest?.('.home-polish .btn-primary, .home-polish .ref-ghost') as HTMLElement | null;
            if (mag && !reduce) {
                const mr = mag.getBoundingClientRect();
                mag.style.translate = `${((e.clientX - mr.left - mr.width / 2) * 0.12).toFixed(1)}px ${((e.clientY - mr.top - mr.height / 2) * 0.2).toFixed(1)}px`;
            }
            const el = (e.target as HTMLElement | null)?.closest?.('.home-polish [class*="__card "], .home-polish [class*="__pictCard"], .home-polish article[class*="__problemCard"], .home-polish [class*="__mediaCard"], .home-polish [class*="__chainStep"]') as HTMLElement | null;
            if (!el) return;
            const r = el.getBoundingClientRect();
            el.style.setProperty('--mx', `${e.clientX - r.left}px`);
            el.style.setProperty('--my', `${e.clientY - r.top}px`);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        document.addEventListener('pointermove', onMove, { passive: true });
        const onOut = (e: PointerEvent) => {
            const mag = (e.target as HTMLElement | null)?.closest?.('.home-polish .btn-primary, .home-polish .ref-ghost') as HTMLElement | null;
            if (mag) mag.style.translate = '';
        };
        document.addEventListener('pointerout', onOut, { passive: true });
        return () => {
            if (parRaf) cancelAnimationFrame(parRaf);
            window.removeEventListener('scroll', onParScroll);
            window.removeEventListener('resize', onParScroll);
            document.removeEventListener('pointerout', onOut);
            if (raf) cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            document.removeEventListener('pointermove', onMove);
        };
    }, []);

    return <div ref={barRef} className="hp-progress" aria-hidden="true" />;
}
