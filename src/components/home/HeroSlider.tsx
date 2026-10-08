'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { HERO_SLIDES } from '@/data/energy';
import styles from './Home.module.css';

const INTERVAL = 6500;

/**
 * Hero background: four original FusionEco illustrations, full-bleed behind the whole hero
 * (including the transparent header). Crossfades on a timer; pauses on hover, focus, hidden tab
 * and prefers-reduced-motion (manual dots only).
 */
export default function HeroSlider() {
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

    useEffect(() => {
        if (paused) return;
        const id = window.setInterval(() => {
            if (reduce.current || document.hidden) return;
            setIndex((i) => (i + 1) % HERO_SLIDES.length);
        }, INTERVAL);
        return () => window.clearInterval(id);
    }, [paused]);

    const go = useCallback((i: number) => setIndex(i), []);

    return (
        <div
            className={styles.slider}
            role="region"
            aria-roledescription="carousel"
            aria-label="FusionEco product views"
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
                        aria-label={`${i + 1} of ${HERO_SLIDES.length}: ${slide.label}`}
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
                        aria-label={`Show slide ${i + 1}: ${slide.label}`}
                        aria-current={i === index ? 'true' : undefined}
                        onClick={() => go(i)}
                    />
                ))}
            </div>
        </div>
    );
}
