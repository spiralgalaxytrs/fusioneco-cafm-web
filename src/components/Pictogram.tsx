/**
 * Duotone SVG pictograms — one drawing style for every solution, industry and capability card.
 * 32×32 grid, 1.75 stroke, rounded joins: a soft tinted body (--pg-soft), an outline (--pg)
 * and one small accent (--pg-accent). Colours come from the controlled tone palette, so the set
 * is colourful but never random. Plain outline icons (components/Icons) stay for small UI.
 */
import type { CSSProperties, ReactNode } from 'react';

type Palette = { main: string; soft: string; accent: string };

const P: Record<string, Palette> = {
    teal: { main: '#1d4ed8', soft: '#bae6fd', accent: '#f59e0b' },
    sky: { main: '#0369a1', soft: '#bae6fd', accent: '#3b82f6' },
    indigo: { main: '#4338ca', soft: '#c7d2fe', accent: '#38bdf8' },
    violet: { main: '#6d28d9', soft: '#ddd6fe', accent: '#f472b6' },
    amber: { main: '#b45309', soft: '#fde68a', accent: '#2563eb' },
    emerald: { main: '#047857', soft: '#a7f3d0', accent: '#84cc16' },
    rose: { main: '#be123c', soft: '#fecdd3', accent: '#f59e0b' },
};

const S = { fill: 'var(--pg-soft)', stroke: 'var(--pg)' } as const;
const L = { fill: 'none', stroke: 'var(--pg)' } as const;
const A = { fill: 'var(--pg-accent)', stroke: 'none' } as const;

/** name → [palette, drawing] */
const GLYPHS: Record<string, [keyof typeof P, ReactNode]> = {
    /* ---- solutions ---- */
    building: ['teal', <>
        <rect x="6" y="5" width="13" height="23" rx="1.5" {...S} />
        <rect x="19" y="13" width="8" height="15" rx="1.5" {...S} />
        <path d="M10 10h1.5M13.5 10H15M10 14.5h1.5M13.5 14.5H15M10 19h1.5M13.5 19H15M22 17.5h2M22 21.5h2" {...L} />
        <rect x="11" y="23" width="3" height="5" {...A} />
    </>],
    calendar: ['teal', <>
        <rect x="5" y="7" width="22" height="20" rx="3" {...S} />
        <path d="M5 12.5h22M11 4.5v5M21 4.5v5" {...L} />
        <circle cx="21.5" cy="21" r="4.5" {...A} />
        <path d="M19.6 21l1.4 1.4 2.6-2.6" stroke="#fff" fill="none" />
    </>],
    bolt: ['sky', <>
        <circle cx="16" cy="16" r="11.5" {...S} />
        <path d="M17.5 7.5 11 17h5l-1.5 7.5L21 15h-5z" fill="var(--pg-accent)" stroke="var(--pg)" />
    </>],
    tag: ['amber', <>
        <path d="M5 6.5v8.2c0 .8.3 1.6.9 2.1l9.3 9.3c.8.8 2 .8 2.8 0l7.9-7.9c.8-.8.8-2 0-2.8L16.6 6.1A3 3 0 0 0 14.5 5H6.5C5.7 5 5 5.7 5 6.5Z" {...S} />
        <circle cx="10.5" cy="10.5" r="2.2" {...A} />
        <path d="M14 18l4 4M17 15l4 4" {...L} />
    </>],
    people: ['teal', <>
        <circle cx="12" cy="11" r="4.5" {...S} />
        <path d="M4 26c.6-4.4 3.9-7 8-7s7.4 2.6 8 7z" {...S} />
        <circle cx="22.5" cy="12.5" r="3.5" {...A} />
        <path d="M21 19.2c3.6-.3 6.4 2 7 6.3h-5" {...L} />
    </>],
    camera: ['sky', <>
        <path d="M5 9.5 21 6l2 7-16 3.5z" {...S} />
        <path d="M23 9.5l4-1v5l-3.3.8" {...L} />
        <path d="M11 15.5 12.5 22M7 26h11" {...L} />
        <circle cx="10" cy="11.3" r="1.8" {...A} />
    </>],
    chip: ['sky', <>
        <rect x="8" y="8" width="16" height="16" rx="3" {...S} />
        <rect x="12.5" y="12.5" width="7" height="7" rx="1.5" {...A} />
        <path d="M12 4.5V8M16 4.5V8M20 4.5V8M12 24v3.5M16 24v3.5M20 24v3.5M4.5 12H8M4.5 16H8M4.5 20H8M24 12h3.5M24 16h3.5M24 20h3.5" {...L} />
    </>],
    cube: ['indigo', <>
        <path d="M16 4 27 10v12l-11 6-11-6V10z" {...S} />
        <path d="M5 10l11 6 11-6M16 16v12" {...L} />
        <path d="M16 4 27 10l-11 6L5 10z" fill="var(--pg-accent)" fillOpacity=".45" stroke="var(--pg)" />
    </>],
    brain: ['violet', <>
        <path d="M12.5 6a4.5 4.5 0 0 0-4.4 5.4A4.8 4.8 0 0 0 6.6 20a4.5 4.5 0 0 0 6 5.8c.9 0 1.8-.3 2.4-.8V7.4A4.2 4.2 0 0 0 12.5 6ZM19.5 6a4.5 4.5 0 0 1 4.4 5.4 4.8 4.8 0 0 1 1.5 8.6 4.5 4.5 0 0 1-6 5.8c-.9 0-1.8-.3-2.4-.8V7.4A4.2 4.2 0 0 1 19.5 6Z" {...S} />
        <path d="M11 13.5c1.4 0 2.5 1 2.5 2.5M21 13.5c-1.4 0-2.5 1-2.5 2.5M11 20.5c1.2-.4 2.2.2 2.5 1.2M21 20.5c-1.2-.4-2.2.2-2.5 1.2" {...L} />
        <path d="M27 3.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z" {...A} />
    </>],
    warning: ['rose', <>
        <path d="M16 4.5 28 25.5H4z" {...S} />
        <path d="M16 12.5v6" {...L} />
        <circle cx="16" cy="22" r="1.6" {...A} />
    </>],
    cart: ['amber', <>
        <path d="M4 6h3.5l3 14h13l2.5-10H9" {...S} />
        <circle cx="12.5" cy="25" r="2.2" {...A} />
        <circle cx="21.5" cy="25" r="2.2" {...A} />
        <path d="M12 14h11" {...L} />
    </>],
    crane: ['emerald', <>
        <path d="M8 27V7h3v20M5 27h14" {...L} />
        <path d="M8 7h19v3.5H8z" {...S} />
        <path d="M23 10.5v5" {...L} />
        <rect x="20" y="15.5" width="6" height="5" rx="1" {...A} />
        <path d="M11 10.5 8 14m3 0-3 4m3 0-3 4" {...L} />
    </>],
    key: ['rose', <>
        <circle cx="11" cy="16" r="6.5" {...S} />
        <circle cx="11" cy="16" r="2.2" {...A} />
        <path d="M17.5 16H28M24 16v4M27.5 16v3" {...L} />
    </>],

    /* ---- industries ---- */
    towers: ['teal', <>
        <rect x="5" y="9" width="9" height="19" rx="1.2" {...S} />
        <rect x="16" y="4" width="11" height="24" rx="1.2" {...S} />
        <path d="M8 13h3M8 17h3M8 21h3M19.5 8.5h4M19.5 12.5h4M19.5 16.5h4M19.5 20.5h4" {...L} />
        <rect x="19.5" y="24" width="4" height="4" {...A} />
    </>],
    bag: ['rose', <>
        <path d="M6 11h20l-1.5 16.5h-17z" {...S} />
        <path d="M11.5 11V9a4.5 4.5 0 0 1 9 0v2" {...L} />
        <circle cx="16" cy="19" r="2.6" {...A} />
    </>],
    medical: ['sky', <>
        <rect x="5" y="5" width="22" height="22" rx="5" {...S} />
        <path d="M13 9.5h6v3.5h3.5v6H19v3.5h-6V19H9.5v-6H13z" fill="var(--pg-accent)" stroke="var(--pg)" />
    </>],
    bed: ['amber', <>
        <path d="M4 25V8M4 19h24v6" {...L} />
        <path d="M4 14.5h7a3 3 0 0 1 3 3V19H4z" {...A} />
        <path d="M14 13h10a4 4 0 0 1 4 4v2H14z" {...S} />
    </>],
    landmark: ['indigo', <>
        <path d="M4 12 16 5l12 7z" {...S} />
        <path d="M7 15v8M12.5 15v8M19.5 15v8M25 15v8M4 26.5h24" {...L} />
        <circle cx="16" cy="9.5" r="1.8" {...A} />
    </>],
    toolbox: ['emerald', <>
        <rect x="4" y="11" width="24" height="15" rx="2.5" {...S} />
        <path d="M11.5 11V7.5h9V11M4 17h24" {...L} />
        <rect x="14" y="15" width="4" height="4.5" rx="1" {...A} />
    </>],
    vault: ['violet', <>
        <rect x="4" y="6" width="24" height="20" rx="2.5" {...S} />
        <circle cx="15" cy="16" r="5.5" {...L} />
        <path d="M15 10.5v2M15 19.5v2M9.5 16h2M18.5 16h2M7.5 26v2.5M24.5 26v2.5" {...L} />
        <circle cx="15" cy="16" r="2" {...A} />
        <rect x="23.5" y="12.5" width="2" height="7" rx="1" {...A} />
    </>],
    home: ['emerald', <>
        <path d="M3.5 15 16 5l12.5 10" {...L} />
        <path d="M7 13v14h18V13L16 6z" {...S} />
        <rect x="13.5" y="19" width="5" height="8" rx="1" {...A} />
        <path d="M10 17.5h2.5M19.5 17.5H22" {...L} />
    </>],
    school: ['amber', <>
        <path d="M2.5 12 16 6l13.5 6L16 18z" {...S} />
        <path d="M8 15v6.5c2.2 2 5 3 8 3s5.8-1 8-3V15" {...L} />
        <path d="M27 13v7" {...L} />
        <circle cx="27" cy="21.5" r="1.8" {...A} />
    </>],

    /* ---- energy capabilities ---- */
    fan: ['sky', <>
        <circle cx="16" cy="16" r="12" {...S} />
        <path d="M16 13.5c-1-4 .5-7 3.5-7 2.7 0 3.4 3.3.6 5.3M18.5 17c3.8 1.5 5.6 4.3 4 6.8-1.4 2.2-4.6 1.2-4.9-2.2M13.5 17.5c-3 2.8-6.3 3-7.6.3-1.1-2.4 1.3-4.7 4.4-3.5" {...L} />
        <circle cx="16" cy="16" r="2.4" {...A} />
    </>],
    bulb: ['amber', <>
        <path d="M16 4a8.5 8.5 0 0 0-5 15.4c.7.5 1 1.3 1 2.1V23h8v-1.5c0-.8.4-1.6 1-2.1A8.5 8.5 0 0 0 16 4Z" {...S} />
        <path d="M12.5 26.5h7M14 12.5l2 4 2-4" {...L} />
        <path d="M27 6.5 29 5M27 13h2.5M3 13h2.5M5 6.5 3 5" stroke="var(--pg-accent)" fill="none" />
    </>],
    gauge: ['teal', <>
        <path d="M4.5 22a11.5 11.5 0 1 1 23 0z" {...S} />
        <path d="M16 22l5.5-7" stroke="var(--pg-accent)" fill="none" strokeWidth="2.25" />
        <path d="M8.5 19l1.5.6M11 13.2l1 1.2M16 11v1.6M21 13.2l-1 1.2M4.5 26h23" {...L} />
        <circle cx="16" cy="22" r="2" {...A} />
    </>],
    chart: ['indigo', <>
        <rect x="4" y="4" width="24" height="24" rx="4" {...S} />
        <rect x="9" y="16" width="3.5" height="7" rx="1" {...A} />
        <rect x="14.25" y="11" width="3.5" height="12" rx="1" fill="var(--pg)" />
        <rect x="19.5" y="14" width="3.5" height="9" rx="1" {...A} />
    </>],
    pulse: ['rose', <>
        <rect x="4" y="6" width="24" height="20" rx="4" {...S} />
        <path d="M7 16.5h4l2.5-5 4 10 2.5-5h5" stroke="var(--pg)" fill="none" />
        <circle cx="25" cy="16.5" r="1.8" {...A} />
    </>],
    drop: ['sky', <>
        <path d="M16 4c4.5 6 9 10.5 9 15a9 9 0 0 1-18 0c0-4.5 4.5-9 9-15Z" {...S} />
        <path d="M12 19.5a4 4 0 0 0 4 4" {...L} />
        <circle cx="21" cy="12" r="2" {...A} />
    </>],
    thermo: ['rose', <>
        <path d="M13 6.5a3 3 0 0 1 6 0v11.2a6 6 0 1 1-6 0z" {...S} />
        <circle cx="16" cy="22.5" r="3" {...A} />
        <path d="M16 19.5V11M22.5 9H26M22.5 13H25" {...L} />
    </>],
    battery: ['emerald', <>
        <rect x="4" y="10" width="20" height="13" rx="2.5" {...S} />
        <path d="M24 14.5h3v4h-3" {...L} />
        <rect x="7" y="13" width="9" height="7" rx="1" {...A} />
        <path d="M18 3.5v3M13 5l1.5 2.5M23 5l-1.5 2.5" stroke="var(--pg-accent)" fill="none" />
    </>],
    bell: ['amber', <>
        <path d="M16 5a7.5 7.5 0 0 0-7.5 7.5c0 5.5-2.5 8.5-2.5 8.5h20s-2.5-3-2.5-8.5A7.5 7.5 0 0 0 16 5Z" {...S} />
        <path d="M13.3 25a2.8 2.8 0 0 0 5.4 0" {...L} />
        <circle cx="23.5" cy="7.5" r="3.5" fill="#e11d48" stroke="none" />
    </>],
    report: ['indigo', <>
        <path d="M8 4h11l6 6v18H8z" {...S} />
        <path d="M19 4v6h6" {...L} />
        <path d="M12 23v-4M16 23v-7M20 23v-5" stroke="var(--pg-accent)" fill="none" strokeWidth="2.25" />
    </>],
    leaf: ['emerald', <>
        <path d="M14.5 27A10 10 0 0 1 12.8 7.2C20.5 5.7 22.5 5 25.5 1.5c1.4 2.8 2.8 5.9 2.8 11.3 0 7.8-6.4 14.2-13.8 14.2Z" {...S} />
        <path d="M3.5 28.5c0-4.2 2.6-7.6 7-8.5 3.3-.7 6.7-2.8 8-4.2" {...L} />
        <circle cx="21" cy="11" r="2" {...A} />
    </>],
    plug: ['teal', <>
        <rect x="8" y="11" width="16" height="9" rx="3" {...S} />
        <path d="M12 11V5M20 11V5M16 20v3.5a4 4 0 0 1-4 4H8" {...L} />
        <circle cx="16" cy="15.5" r="1.8" {...A} />
    </>],
    nodes: ['indigo', <>
        <circle cx="16" cy="16" r="5" {...S} />
        <path d="M16 11V6M16 21v5M11 16H6M21 16h5" {...L} />
        <circle cx="16" cy="5" r="2.2" {...A} />
        <circle cx="16" cy="27" r="2.2" {...A} />
        <circle cx="5" cy="16" r="2.2" {...A} />
        <circle cx="27" cy="16" r="2.2" {...A} />
    </>],

    /* ---- problems ---- */
    coins: ['rose', <>
        <ellipse cx="13" cy="20" rx="8" ry="3.5" {...S} />
        <path d="M5 20v4c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5v-4" {...L} />
        <ellipse cx="13" cy="15" rx="8" ry="3.5" {...S} />
        <path d="M24 13V4m0 0-3 3m3-3 3 3" stroke="var(--pg-accent)" fill="none" strokeWidth="2" />
    </>],
    eyeoff: ['indigo', <>
        <path d="M3.5 16S8 8.5 16 8.5 28.5 16 28.5 16 24 23.5 16 23.5 3.5 16 3.5 16Z" {...S} />
        <circle cx="16" cy="16" r="3.5" {...A} />
        <path d="M5 27 27 5" stroke="var(--pg)" fill="none" strokeWidth="2" />
    </>],
    clipboard: ['amber', <>
        <rect x="6" y="6" width="20" height="22" rx="2.5" {...S} />
        <rect x="11" y="3.5" width="10" height="5" rx="1.5" {...A} />
        <path d="M10.5 14h11M10.5 18.5h11M10.5 23h6" {...L} />
    </>],
    unlink: ['sky', <>
        <path d="M13 9.5 11.5 8a5 5 0 0 0-7 7l3 3a5 5 0 0 0 5 1.2" {...S} />
        <path d="M19 22.5l1.5 1.5a5 5 0 0 0 7-7l-3-3a5 5 0 0 0-5-1.2" {...S} />
        <path d="M5 4l2 2.5M4 9h3M27 28l-2-2.5M28 23h-3" stroke="var(--pg-accent)" fill="none" strokeWidth="2" />
    </>],
    ruler: ['teal', <>
        <rect x="3" y="11" width="26" height="10" rx="2" {...S} />
        <path d="M8 11v4M12.5 11v3M17 11v4M21.5 11v3M26 11v4" {...L} />
        <circle cx="25" cy="6" r="3" {...A} />
    </>],
    globe: ['emerald', <>
        <circle cx="16" cy="16" r="12" {...S} />
        <path d="M4 16h24M16 4c3.5 3.3 5 7.3 5 12s-1.5 8.7-5 12c-3.5-3.3-5-7.3-5-12s1.5-8.7 5-12Z" {...L} />
        <path d="M22 6.5c2.8-.6 4.6-.3 5 .8.5 1.4-1.8 3.8-5.6 6" stroke="var(--pg-accent)" fill="none" strokeWidth="2" />
    </>],
};

export type PictogramName = keyof typeof GLYPHS;

export default function Pictogram({ name, size = 34, tone, className }: { name: string; size?: number; tone?: keyof typeof P; className?: string }) {
    const g = GLYPHS[name] ?? GLYPHS.building;
    const pal = P[tone ?? g[0]];
    const style = { '--pg': pal.main, '--pg-soft': pal.soft, '--pg-accent': pal.accent } as CSSProperties;
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 32 32"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            className={className}
            style={style}
        >
            {g[1]}
        </svg>
    );
}

/** Pictogram for each solution slug and industry slug. */
export const SOLUTION_PICTOGRAM: Record<string, string> = {
    'cafm-software': 'building',
    'preventive-maintenance': 'calendar',
    'iot-energy-management': 'bolt',
    'asset-management': 'tag',
    'vendor-management': 'people',
    'camera-health-monitoring': 'camera',
    'smart-building-management': 'chip',
    // 'digital-twin': 'cube',
    'ai-agents': 'brain',
    'permit-to-work': 'warning',
    'procurement-management': 'cart',
    // 'construction-to-operations': 'crane',
    'access-control': 'key',
};

export const INDUSTRY_PICTOGRAM: Record<string, string> = {
    'commercial-real-estate': 'towers',
    'shopping-malls': 'bag',
    'hospitals-healthcare': 'medical',
    'hotels-hospitality': 'bed',
    'government-facilities': 'landmark',
    'fm-companies': 'toolbox',
    'banks': 'vault',
    'residential-communities': 'home',
    'educational-institutions': 'school',
};
