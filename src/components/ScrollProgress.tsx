'use client';

/**
 * Thin reading-progress bar pinned to the bottom edge of the fixed header.
 * Absolutely positioned inside the header, so it never takes up layout space.
 * Driven by a page-wide ScrollTrigger (start 0 → end "max"); it re-measures on every
 * ScrollTrigger.refresh(), which ScrollAnimations fires when the page height changes.
 */
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Header.module.css';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
    const bar = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    useEffect(() => {
        const el = bar.current;
        if (!el) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const ctx = gsap.context(() => {
            gsap.fromTo(el, { scaleX: 0 }, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: { start: 0, end: 'max', scrub: reduce ? true : 0.3, invalidateOnRefresh: true },
            });
        });
        return () => ctx.revert();
    }, [pathname]);

    return <div ref={bar} className={styles.progress} aria-hidden="true" />;
}
