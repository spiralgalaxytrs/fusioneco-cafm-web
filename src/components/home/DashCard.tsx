'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Ref.module.css';

/**
 * Decorative glass dashboard card used as hero / section art. Purely illustrative: it is hidden from
 * assistive tech and carries no claims of its own. The ring counts up and the chart draws in the
 * first time the card scrolls into view (instant when reduced motion is on).
 */
type Props = {
    variant?: 'hero' | 'bars';
    title: string;
    caption?: string;
    value: number;
    className?: string;
};

const R = 44;
const C = 2 * Math.PI * R;

export default function DashCard({ variant = 'hero', title, caption, value, className = '' }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const [n, setN] = useState(0);
    const [seen, setSeen] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let raf = 0;
        const run = () => {
            setSeen(true);
            if (reduce) { setN(value); return; }
            const t0 = performance.now();
            const tick = (t: number) => {
                const k = Math.min(1, (t - t0) / 1600);
                setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
                if (k < 1) raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
        };
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { run(); io.disconnect(); }
        }, { threshold: 0.3 });
        io.observe(el);
        return () => { io.disconnect(); cancelAnimationFrame(raf); };
    }, [value]);

    return (
        <div ref={ref} className={`${styles.dash} ${variant === 'bars' ? styles.dashBars : ''} ${seen ? styles.dashOn : ''} ${className}`} aria-hidden="true">
            <div className={styles.dashHead}>
                <span className={styles.dashDot} />
                <span>{title}</span>
            </div>
            {variant === 'hero' ? (
                <div className={styles.dashBody}>
                    <div className={styles.ring}>
                        <svg viewBox="0 0 100 100" width="100%" height="100%">
                            <defs>
                                <linearGradient id="dashRing" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0%" stopColor="#22d3ee" />
                                    <stop offset="100%" stopColor="#3b82f6" />
                                </linearGradient>
                            </defs>
                            <circle cx="50" cy="50" r={R} className={styles.ringTrack} />
                            <circle
                                cx="50" cy="50" r={R}
                                className={styles.ringBar}
                                style={{ strokeDasharray: C, strokeDashoffset: C * (1 - (n / 100)) }}
                                transform="rotate(-90 50 50)"
                            />
                        </svg>
                        <span className={styles.ringNum}>{n}%</span>
                    </div>
                    <svg className={styles.spark} viewBox="0 0 120 60" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="dashFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path d="M0 50 C14 46 20 52 32 40 S54 30 66 34 S88 14 100 18 L120 6 L120 60 L0 60Z" fill="url(#dashFill)" />
                        <path className={styles.sparkLine} pathLength={1} d="M0 50 C14 46 20 52 32 40 S54 30 66 34 S88 14 100 18 L120 6" />
                    </svg>
                </div>
            ) : (
                <div className={styles.dashBody}>
                    <div className={styles.barsWrap}>
                        {[34, 52, 40, 68, 48, 76, 58, 90, 64, 82].map((h, i) => (
                            <span key={i} className={styles.bar} style={{ ['--h' as string]: `${h}%`, ['--i' as string]: i }} />
                        ))}
                    </div>
                    <div className={`${styles.ring} ${styles.ringSm}`}>
                        <svg viewBox="0 0 100 100" width="100%" height="100%">
                            <circle cx="50" cy="50" r={R} className={styles.ringTrack} />
                            <circle
                                cx="50" cy="50" r={R}
                                className={styles.ringBar}
                                style={{ strokeDasharray: C, strokeDashoffset: C * (1 - (n / 100)) }}
                                transform="rotate(-90 50 50)"
                            />
                        </svg>
                        <span className={styles.ringNum}>{n}%</span>
                    </div>
                </div>
            )}
            {caption && <div className={styles.dashCaption}>{caption}</div>}
        </div>
    );
}
