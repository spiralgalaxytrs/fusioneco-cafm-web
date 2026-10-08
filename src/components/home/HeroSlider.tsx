'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './Home.module.css';

const INTERVAL = 6500;

/**
 * Hero background: four original FusionEco illustrations, full-bleed behind the whole hero
 * (including the transparent header). Crossfades on a timer; pauses on hover, focus, hidden tab
 * and prefers-reduced-motion (manual dots only).
 */
type Slide = { src: string; label: string; alt: string };
type Labels = { region: string; show: string; of: string };
const fill = (t: string, v: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));

export default function HeroSlider({ slides: HERO_SLIDES, labels }: { slides: Slide[]; labels: Labels }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const reduce = useRef(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        reduce.current = mq.matches;
        const onChange = () => (reduce.current = mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const count = HERO_SLIDES.length;
    useEffect(() => {
        if (paused) return;
        const id = window.setInterval(() => {
            if (reduce.current || document.hidden) return;
            setIndex((i) => (i + 1) % count);
        }, INTERVAL);
        return () => window.clearInterval(id);
    }, [paused, count]);

    const go = useCallback((i: number) => setIndex(i), []);

    return (
        <div
            className={styles.slider}
            role="region"
            aria-roledescription="carousel"
            aria-label={labels.region}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            {HERO_SLIDES.map((slide, i) => {
                const active = i === index;
                return (
                    <div
                        key={slide.label}
                        className={`${styles.slide} ${active ? styles.slideActive : ''}`}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={fill(labels.of, { i: i + 1, n: HERO_SLIDES.length, label: slide.label })}
                        aria-hidden={!active}
                    >
                        <Image
                            src={slide.src}
                            alt={slide.alt}
                            fill
                            unoptimized
                            priority={i === 0}
                            loading={i === 0 ? undefined : 'lazy'}
                            sizes="100vw"
                            className={styles.slidePhoto}
                        />
                    </div>
                );
            })}

            <p className={styles.slideCaption}>{HERO_SLIDES[index].label}</p>

            <div className={styles.dots}>
                {HERO_SLIDES.map((slide, i) => (
                    <button
                        key={slide.label}
                        type="button"
                        className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
                        aria-label={fill(labels.show, { n: i + 1, label: slide.label })}
                        aria-current={i === index ? 'true' : undefined}
                        onClick={() => go(i)}
                    />
                ))}
            </div>
        </div>
    );
}
