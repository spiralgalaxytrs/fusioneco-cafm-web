'use client';

import { useEffect, useRef } from 'react';

/**
 * Decorative homepage effects only (no content, no logic):
 *  - top scroll-progress bar
 *  - pointer spotlight on cards (sets --mx / --my CSS vars)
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

        const onMove = (e: PointerEvent) => {
            const el = (e.target as HTMLElement | null)?.closest?.('.home-polish [class*="_card__"], .home-polish [class*="_pictCard__"], .home-polish [class*="_problemCard__"], .home-polish [class*="_mediaCard__"]') as HTMLElement | null;
            if (!el) return;
            const r = el.getBoundingClientRect();
            el.style.setProperty('--mx', `${e.clientX - r.left}px`);
            el.style.setProperty('--my', `${e.clientY - r.top}px`);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        document.addEventListener('pointermove', onMove, { passive: true });
        return () => {
            if (raf) cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            document.removeEventListener('pointermove', onMove);
        };
    }, []);

    return <div ref={barRef} className="hp-progress" aria-hidden="true" />;
}
