import type { ReactNode } from 'react';
import { getIcon } from '@/utils/iconMap';
import { IconHexagon, IconFileText, IconMessageCircle, IconBell, IconX, IconCheckCircle } from '@/components/Icons';
import type { IndustryData } from '@/data/industries';
import styles from './Visuals.module.css';

/* ------------------------------------------------------------------
   Industry hero scenes — 480×360 line-art, ground at y=310.
   Each scene declares its IoT sensor points; they link to a gateway.
   ------------------------------------------------------------------ */

type Pt = [number, number];
type Scene = { draw: ReactNode; nodes: Pt[]; gateway: Pt };

const L = styles.sceneLine;
const F = styles.sceneFill;
const W = styles.sceneWin;
const WL = styles.sceneWinLit;
const A = styles.sceneAccent;

/** Window grid helper; every `litEvery`-th pane glows. */
function windows(x: number, y: number, cols: number, rows: number, w: number, h: number, gap: number, litEvery = 5, seed = 0) {
    const out: ReactNode[] = [];
    for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
            const i = r * cols + c + seed;
            out.push(
                <rect
                    key={`${x}-${r}-${c}`}
                    x={x + c * (w + gap)}
                    y={y + r * (h + gap)}
                    width={w}
                    height={h}
                    rx={1.5}
                    className={i % litEvery === 0 ? WL : W}
                    style={i % litEvery === 0 ? { animationDelay: `${(i % 7) * 0.5}s` } : undefined}
                />,
            );
        }
    return out;
}

const SCENES: Record<string, Scene> = {
    'commercial-real-estate': {
        gateway: [240, 40],
        nodes: [[125, 120], [245, 175], [345, 95], [125, 250]],
        draw: (
            <>
                <rect className={F} x={70} y={100} width={110} height={210} rx={3} />
                {windows(84, 116, 4, 8, 16, 14, 8, 5, 1)}
                <rect className={F} x={195} y={150} width={100} height={160} rx={3} />
                {windows(209, 166, 3, 6, 18, 14, 10, 4, 2)}
                <rect className={F} x={310} y={70} width={90} height={240} rx={3} />
                {windows(322, 86, 3, 10, 16, 12, 9, 6, 3)}
                <path className={L} d="M355 70 V40 M345 52 h20" />
                <path className={A} d="M70 100 h110 M310 70 h90" />
            </>
        ),
    },
    'shopping-malls': {
        gateway: [240, 50],
        nodes: [[110, 170], [240, 150], [370, 170], [240, 260]],
        draw: (
            <>
                <path className={F} d="M50 310 V160 Q240 100 430 160 V310 Z" />
                <rect className={F} x={190} y={120} width={100} height={26} rx={6} />
                <path className={A} d="M205 133 h70" />
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <path key={i} className={L} d={`M${70 + i * 45} 196 q11.25 14 22.5 0 q11.25 14 22.5 0`} />
                ))}
                {[0, 1, 2, 3].map((i) => (
                    <rect key={i} className={i === 1 ? WL : W} x={72 + i * 92} y={214} width={62} height={56} rx={3} />
                ))}
                <rect className={F} x={214} y={248} width={52} height={62} rx={2} />
                <path className={L} d="M240 248 V310" />
                <path className={L} d="M50 196 H430" />
            </>
        ),
    },
    'hospitals-healthcare': {
        gateway: [240, 36],
        nodes: [[150, 170], [330, 170], [240, 230], [95, 260]],
        draw: (
            <>
                <rect className={F} x={140} y={110} width={200} height={200} rx={3} />
                <rect className={F} x={60} y={190} width={80} height={120} rx={3} />
                <rect className={F} x={340} y={190} width={80} height={120} rx={3} />
                {windows(158, 150, 5, 5, 22, 14, 10, 6, 0)}
                {windows(72, 206, 2, 3, 22, 14, 12, 4, 1)}
                {windows(352, 206, 2, 3, 22, 14, 12, 4, 2)}
                <rect className={F} x={216} y={66} width={48} height={48} rx={8} />
                <path className={A} d="M240 76 V104 M226 90 H254" strokeWidth={4} />
                <path className={L} d="M205 310 V280 H275 V310 M195 280 H285" />
            </>
        ),
    },
    'hotels-hospitality': {
        gateway: [235, 26],
        nodes: [[235, 100], [235, 190], [110, 250], [380, 290]],
        draw: (
            <>
                <rect className={F} x={170} y={56} width={130} height={254} rx={3} />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <g key={i}>
                        <rect className={i % 3 === 1 ? WL : W} x={182} y={70 + i * 25} width={106} height={13} rx={1.5} style={{ animationDelay: `${i * 0.4}s` }} />
                        <path className={L} d={`M178 ${86 + i * 25} H292`} />
                    </g>
                ))}
                <rect className={F} x={60} y={220} width={110} height={90} rx={3} />
                {windows(74, 236, 3, 2, 22, 16, 10, 3, 1)}
                <path className={L} d="M60 220 l55 -22 l55 22" />
                <rect className={styles.sceneWin} x={320} y={286} width={110} height={18} rx={9} />
                <path className={A} d="M330 295 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0" />
                <path className={L} d="M318 286 V268 M318 268 l14 0" />
            </>
        ),
    },
    'government-facilities': {
        gateway: [240, 24],
        nodes: [[120, 230], [240, 230], [360, 230], [240, 120]],
        draw: (
            <>
                <path className={F} d="M200 120 Q240 60 280 120 Z" />
                <path className={L} d="M240 60 V30 M240 30 h22 v12 h-22" />
                <path className={F} d="M70 170 L240 120 L410 170 Z" />
                <rect className={F} x={80} y={170} width={320} height={16} />
                {[0, 1, 2, 3, 4, 5].map((i) => (
                    <g key={i}>
                        <rect className={F} x={100 + i * 52} y={186} width={18} height={100} rx={2} />
                        <path className={L} d={`M96 ${186} h26`} transform={`translate(${i * 52} 0)`} />
                    </g>
                ))}
                <rect className={F} x={70} y={286} width={340} height={10} />
                <rect className={F} x={58} y={296} width={364} height={14} />
                <path className={A} d="M70 170 L240 120 L410 170" />
            </>
        ),
    },
    'fm-companies': {
        gateway: [240, 150],
        nodes: [[90, 90], [390, 90], [90, 270], [390, 270]],
        draw: (
            <>
                {[[60, 60], [360, 60], [60, 240], [360, 240]].map(([x, y], i) => (
                    <g key={i}>
                        <rect className={F} x={x} y={y} width={60} height={60} rx={4} />
                        {windows(x + 9, y + 10, 3, 3, 9, 9, 6, 4, i)}
                    </g>
                ))}
                <rect className={F} x={190} y={196} width={100} height={114} rx={4} />
                {windows(204, 212, 4, 4, 13, 12, 8, 5, 2)}
                <path className={A} d="M190 196 h100" />
            </>
        ),
    },
};

export function IndustryScene({ industry }: { industry: IndustryData }) {
    const scene = SCENES[industry.slug] ?? SCENES['commercial-real-estate'];
    const [gx, gy] = scene.gateway;
    const [top, bottom] = industry.stats;
    const pct = (v: string) => {
        const n = parseFloat(v);
        return v.includes('%') && n <= 100 ? n : 80;
    };

    return (
        <div className={styles.scene} aria-hidden="true">
            <svg className={styles.sceneSvg} viewBox="0 0 480 360">
                <line className={styles.sceneGround} x1={20} x2={460} y1={310} y2={310} />
                <line className={styles.sceneGround} x1={60} x2={420} y1={318} y2={318} opacity={0.5} />
                {scene.draw}

                {/* sensor → gateway links */}
                {scene.nodes.map(([x, y], i) => (
                    <path key={`l${i}`} className={`${styles.link} ${styles.flow}`} d={`M${x} ${y} Q${(x + gx) / 2} ${Math.min(y, gy) - 10} ${gx} ${gy}`} style={{ animationDelay: `${i * 0.3}s` }} />
                ))}

                {/* sensors */}
                {scene.nodes.map(([x, y], i) => (
                    <g key={`n${i}`}>
                        <circle className={`${styles.nodeRing} ${styles.pulse}`} cx={x} cy={y} r={6} style={{ animationDelay: `${i * 0.6}s` }} />
                        <circle className={styles.node} cx={x} cy={y} r={3.5} />
                    </g>
                ))}

                {/* gateway */}
                <circle className={`${styles.nodeRing} ${styles.pulse}`} cx={gx} cy={gy} r={12} />
                <rect className={styles.gateway} x={gx - 13} y={gy - 13} width={26} height={26} rx={7} />
                <path className={styles.sceneAccent} d={`M${gx - 5} ${gy + 3} q5 -8 10 0 M${gx - 8} ${gy} q8 -12 16 0`} />
            </svg>

            {top && (
                <div className={`${styles.sceneCard} ${styles.sceneCardTop} ${styles.float}`}>
                    <span className={styles.sceneCardValue}>{top.value}</span>
                    <span className={styles.sceneCardLabel}>{top.label}</span>
                    <span className={styles.sceneCardBar}><i style={{ width: `${pct(top.value)}%` }} /></span>
                </div>
            )}
            {bottom && (
                <div className={`${styles.sceneCard} ${styles.sceneCardBottom} ${styles.float}`}>
                    <span className={styles.sceneCardValue}>{bottom.value}</span>
                    <span className={styles.sceneCardLabel}>{bottom.label}</span>
                    <span className={styles.sceneCardBar}><i style={{ width: `${pct(bottom.value)}%` }} /></span>
                </div>
            )}
        </div>
    );
}

/** Ring gauge for percentage stats (≤100%); icon tile for multipliers / counts. */
export function StatGauge({ value }: { value: string }) {
    const n = parseFloat(value);
    if (!value.includes('%') || Number.isNaN(n) || n > 100) {
        return <span className={styles.gaugeIcon} aria-hidden="true">{getIcon('trending-up', 26)}</span>;
    }
    return (
        <svg className={styles.gauge} viewBox="0 0 64 64" aria-hidden="true">
            <circle className={styles.gaugeTrack} cx={32} cy={32} r={26} />
            {/* clockwise from 12 o'clock */}
            <path className={styles.gaugeFill} d="M32 6 a26 26 0 1 1 0 52 a26 26 0 1 1 0 -52" pathLength={100} style={{ strokeDashoffset: 100 - n }} />
        </svg>
    );
}

/** Before (scattered tools) → FusionEco hub → after (one ordered system). */
export function TransformDiagram() {
    const wire = (
        <svg className={styles.tWire} viewBox="0 0 100 24" preserveAspectRatio="none">
            <path className={styles.tWireBase} d="M0 12 H100" />
            <path className={`${styles.tWireLive} ${styles.flow}`} d="M0 12 H100" />
        </svg>
    );
    return (
        <div className={styles.transform} aria-hidden="true">
            <div className={styles.chaos}>
                <span className={styles.chaosItem}><IconFileText size={18} /></span>
                <span className={styles.chaosItem}><IconMessageCircle size={18} /></span>
                <span className={styles.chaosItem}><IconBell size={18} /></span>
                <span className={styles.chaosItem}><IconX size={18} /></span>
            </div>
            {wire}
            <span className={styles.hub}><IconHexagon size={30} /></span>
            {wire}
            <div className={styles.order}>
                {[78, 62, 88, 54].map((w, i) => (
                    <span key={i} className={styles.orderRow}>
                        <i><IconCheckCircle size={12} /></i>
                        <b style={{ width: `${w}%` }} />
                    </span>
                ))}
            </div>
        </div>
    );
}

/** Pictogram for a module chip, chosen from its name. */
const MODULE_RULES: [RegExp, string][] = [
    [/energy/i, 'zap'],
    [/asset/i, 'package'],
    [/vendor|technician/i, 'users'],
    [/camera/i, 'camera'],
    [/complaint|reactive/i, 'bell'],
    [/compliance/i, 'shield'],
    [/sla/i, 'target'],
    [/report|analytics/i, 'bar-chart'],
    [/ppm|cafm/i, 'calendar'],
];

export function ModuleIcon({ name }: { name: string }) {
    const icon = MODULE_RULES.find(([re]) => re.test(name))?.[1] ?? 'check-circle';
    return <span className={styles.chipIcon} aria-hidden="true">{getIcon(icon, 15)}</span>;
}
