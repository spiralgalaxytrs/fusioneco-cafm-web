'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { IconPlay } from '@/components/Icons';
import styles from './Home.module.css';

/**
 * Hero background: a looping, muted product film (built by scripts/overview-video), full-bleed
 * behind the whole hero including the transparent header. The poster is the LCP image and stays
 * underneath; the video source is only attached after hydration (720p or 1080p for the screen,
 * WebM/VP9 where supported, else MP4) and fades in once it is actually playing. Reduced motion or
 * data saver → poster only. Plays only while the hero is on screen; the pause button covers
 * WCAG 2.2.2 for moving content.
 */
type Labels = { alt: string; pause: string; play: string };

/** `film`: file prefix in /public/videos; `webm`: whether -720/-1080.webm exist; `uhd`: whether -2160.mp4 exists. */
export default function HeroVideo({ lang, labels, film, webm = false, uhd = false }: { lang: 'en' | 'ar'; labels: Labels; film: string; webm?: boolean; uhd?: boolean }) {
    const ref = useRef<HTMLVideoElement>(null);
    const pausedRef = useRef(false);
    const [playing, setPlaying] = useState(false);
    const [paused, setPaused] = useState(false);
    const base = `/videos/${film}`;

    useEffect(() => {
        const v = ref.current;
        if (!v) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
        if (reduce || saveData) return;

        const px = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
        const size = uhd && px >= 2560 ? 2160 : px >= 1280 ? 1080 : 720;
        const ext = webm && size !== 2160 && v.canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
        v.src = `${base}-${size}.${ext}`;

        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !pausedRef.current) v.play().catch(() => {});
            else v.pause();
        }, { threshold: 0.15 });
        io.observe(v);
        return () => {
            io.disconnect();
            v.pause();
            v.removeAttribute('src');
            v.load();
        };
    }, [base, webm, uhd]);

    const toggle = () => {
        const v = ref.current;
        if (!v) return;
        pausedRef.current = !pausedRef.current;
        setPaused(pausedRef.current);
        if (pausedRef.current) v.pause();
        else v.play().catch(() => {});
    };

    return (
        <div className={`${styles.slider} ${lang === 'ar' ? styles.heroMediaAr : ''}`}>
            <Image src={`${base}-poster.webp`} alt={labels.alt} fill priority sizes="100vw" className={styles.heroMedia} />
            <video
                ref={ref}
                className={`${styles.heroMedia} ${playing ? styles.heroVideoOn : ''}`}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                tabIndex={-1}
                onPlaying={() => setPlaying(true)}
            />
            {playing && (
                <button
                    type="button"
                    className={styles.heroToggle}
                    onClick={toggle}
                    aria-pressed={paused}
                    aria-label={paused ? labels.play : labels.pause}
                >
                    {paused ? <IconPlay size={14} /> : <span className={styles.heroPauseGlyph} aria-hidden="true" />}
                </button>
            )}
        </div>
    );
}
