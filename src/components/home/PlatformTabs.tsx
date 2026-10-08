'use client';

import { useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from '@/i18n/routing';
import { IconArrowRight } from '@/components/Icons';
import { getIcon } from '@/utils/iconMap';
import type { PlatformPart, Shot, ShotKey } from '@/data/platform';
import styles from './Home.module.css';

/** Five connected parts of the platform as an accessible tab set with the real product screen for each. */
type Labels = { tablist: string; explore: string };

export default function PlatformTabs({ parts: PLATFORM_PARTS, shots: SHOTS, labels }: { parts: PlatformPart[]; shots: Record<ShotKey, Shot>; labels: Labels }) {
    const [active, setActive] = useState(0);
    const reduce = useReducedMotion();
    const part = PLATFORM_PARTS[active];
    const shot = SHOTS[part.shot];

    const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
        const delta = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        let next = i + delta;
        if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = PLATFORM_PARTS.length - 1;
        else if (!delta) return;
        e.preventDefault();
        next = (next + PLATFORM_PARTS.length) % PLATFORM_PARTS.length;
        setActive(next);
        document.getElementById(`part-tab-${PLATFORM_PARTS[next].key}`)?.focus();
    };

    return (
        <div className={styles.tabs}>
            <div className={styles.tabList} role="tablist" aria-orientation="vertical" aria-label={labels.tablist}>
                {PLATFORM_PARTS.map((p, i) => {
                    const selected = i === active;
                    return (
                        <button
                            key={p.key}
                            id={`part-tab-${p.key}`}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            aria-controls="part-panel"
                            tabIndex={selected ? 0 : -1}
                            className={`${styles.tab} tone-${p.tone} ${selected ? styles.tabActive : ''}`}
                            onClick={() => setActive(i)}
                            onKeyDown={(e) => onKey(e, i)}
                        >
                            <span className={styles.tabIcon} aria-hidden="true">{getIcon(p.icon, 18)}</span>
                            <span className={styles.tabText}>
                                <span className={styles.tabLabel}>{p.label}</span>
                                <span className={styles.tabTitle}>{p.title}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className={styles.tabPanelFrame}>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={part.key}
                        id="part-panel"
                        role="tabpanel"
                        aria-labelledby={`part-tab-${part.key}`}
                        className={`${styles.tabPanel} tone-${part.tone}`}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        transition={{ duration: reduce ? 0.01 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className={styles.tabShot}>
                            <Image src={shot.src} alt={shot.alt} width={1600} height={900} sizes="(max-width: 1023px) 100vw, 760px" />
                        </div>
                        <div className={styles.tabBody}>
                            <h3>{part.title}</h3>
                            <p>{part.summary}</p>
                            <ul className={styles.tabPoints}>
                                {part.points.map((pt) => <li key={pt}>{pt}</li>)}
                            </ul>
                            <Link href={part.href} className={styles.tabLink}>
                                {labels.explore.replace('{name}', part.title)} <IconArrowRight size={14} />
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
