/**
 * Original product visual used wherever the site used to show a real platform screen. It tells
 * what a page does — its title and three real features on floating cards over an abstract motif
 * (live signals, a workflow, an asset stack, analytics, the 3D twin, a plan or the building tree) —
 * without reproducing the dashboard layout, navigation or data. Pure markup + CSS: no client JS,
 * no image requests; motion is CSS only and stops under prefers-reduced-motion.
 */
import type { ReactNode } from 'react';
import { getIcon } from '@/utils/iconMap';
import type { Shot, Tone, VisualKind } from '@/data/platform';
import v from './ProductVisual.module.css';

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(' ');

const KIND_TONE: Record<VisualKind, Tone> = {
    live: 'sky', flow: 'teal', asset: 'amber', insight: 'indigo', twin: 'violet', plan: 'emerald', tree: 'teal',
};

/** Decorative motifs, drawn on a 160×90 grid; the right-hand half carries the drawing. */
const MOTIFS: Record<VisualKind, ReactNode> = {
    live: <>
        <g className={v.dash}>
            <path d="M118 42 L84 18 M118 42 L150 16 M118 42 L146 70 M118 42 L88 70" />
        </g>
        <circle cx="118" cy="42" r="9" className={v.ring} />
        <circle cx="118" cy="42" r="9" className={cx(v.ring, v.ringLate)} />
        <circle cx="118" cy="42" r="7" className={v.solid} />
        {[[84, 18], [150, 16], [146, 70], [88, 70]].map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r="2.6" className={v.node} />)}
        <path d="M80 84 C 92 78, 98 82, 108 76 S 124 70, 132 76 S 148 80, 158 72" className={v.line} />
    </>,
    flow: <>
        <circle cx="128" cy="44" r="34" className={v.faint} />
        <circle cx="128" cy="44" r="22" className={cx(v.faint, v.dash)} />
        <circle cx="128" cy="10" r="2.4" className={v.node} />
        <circle cx="158" cy="56" r="2.4" className={v.node} />
    </>,
    asset: <>
        {[64, 52, 40].map((y, i) => (
            <path key={y} d={`M124 ${y - 12} L150 ${y} L124 ${y + 12} L98 ${y} Z`} className={cx(v.plate, i === 2 && v.plateTop)} />
        ))}
        <path d="M124 14 a12 12 0 1 1 -0.01 0" className={v.faint} />
        <path d="M124 14 a12 12 0 0 1 11.4 15.7" className={v.arc} />
        <path d="M96 82 H152" className={v.faint} />
        {[100, 116, 132, 148].map((x, i) => <circle key={x} cx={x} cy="82" r="2" className={i < 2 ? v.solid : v.node} />)}
    </>,
    insight: <>
        <path d="M96 76 H156" className={v.faint} />
        {[[100, 30], [110, 44], [120, 22], [130, 36], [140, 18], [150, 28]].map(([x, h], i) => (
            <rect key={x} x={x - 3.5} y={76 - h} width="7" height={h} rx="2" className={cx(v.bar, i === 4 && v.barHi)} style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
        <path d="M98 50 L110 38 L120 44 L132 28 L142 32 L154 16" className={v.line} />
        <circle cx="154" cy="16" r="2.6" className={v.solid} />
    </>,
    twin: <>
        <path d="M124 14 L148 26 L124 38 L100 26 Z" className={v.plateTop} />
        <path d="M100 26 V66 L124 78 V38 M148 26 V66 L124 78" className={v.wire} />
        {[36, 46, 56].map((y) => <path key={y} d={`M100 ${y} L124 ${y + 12} L148 ${y}`} className={v.faint} />)}
        <path d="M86 72 L124 90 L160 72" className={v.faint} />
        {[[112, 44], [138, 54], [120, 64]].map(([x, y], i) => (
            <g key={x}>
                <circle cx={x} cy={y} r="6" className={v.ring} style={{ animationDelay: `${i * 0.7}s` }} />
                <circle cx={x} cy={y} r="2.6" className={i === 1 ? v.accent : v.solid} />
            </g>
        ))}
    </>,
    plan: <>
        <rect x="94" y="12" width="62" height="64" rx="6" className={v.plate} />
        <path d="M94 24 H156" className={v.faint} />
        {Array.from({ length: 20 }, (_, i) => {
            const x = 99 + (i % 5) * 11.5;
            const y = 29 + Math.floor(i / 5) * 11.5;
            const on = [1, 6, 8, 12, 17].includes(i);
            return <rect key={i} x={x} y={y} width="7.5" height="7.5" rx="2" className={i === 12 ? v.accent : on ? v.solid : v.cell} />;
        })}
    </>,
    tree: <>
        {[66, 54, 42, 30].map((y, i) => (
            <path key={y} d={`M126 ${y - 10} L148 ${y} L126 ${y + 10} L104 ${y} Z`} className={cx(v.plate, i === 3 && v.plateTop)} />
        ))}
        <path d="M126 20 V8" className={v.dash} />
        <circle cx="126" cy="8" r="2.6" className={v.solid} />
    </>,
};

export default function ProductVisual({ shot, tone, className, parallax }: { shot: Shot; tone?: Tone; className?: string; parallax?: boolean }) {
    const ordered = shot.kind === 'flow' || shot.kind === 'tree';
    return (
        <div
            className={cx(v.stage, v[shot.kind], `tone-${tone ?? KIND_TONE[shot.kind]}`, className)}
            role="img"
            aria-label={`${shot.caption}: ${shot.features.join(', ')}`}
            data-parallax={parallax ? 'float' : undefined}
        >
            <svg className={v.motif} viewBox="0 0 160 90" preserveAspectRatio="xMaxYMid meet" aria-hidden="true" focusable="false">
                {MOTIFS[shot.kind]}
            </svg>
            <div className={v.head} aria-hidden="true">
                <span className={v.headIcon}>{getIcon(shot.icon, 18)}</span>
                <span className={v.headText}>{shot.caption}</span>
            </div>
            {ordered ? (
                <ol className={v.steps} aria-hidden="true">
                    {shot.features.map((f, i) => (
                        <li key={f} className={v.step}>
                            <span className={v.stepNum}>{String(i + 1).padStart(2, '0')}</span>
                            <span>{f}</span>
                        </li>
                    ))}
                </ol>
            ) : (
                <ul className={v.cards} aria-hidden="true">
                    {shot.features.map((f, i) => (
                        <li key={f} className={v.card}>
                            <span className={cx(v.cardDot, i === 0 && v.cardDotLive)} />
                            <span className={v.cardText}>{f}</span>
                            <span className={v.cardBar} style={{ ['--w' as string]: `${[72, 48, 60][i]}%` }} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
