/**
 * Content localisation for strings that live in code (src/data/*, page copy) rather than in
 * next-intl message files. Dictionaries are keyed by the English source text, so data modules
 * stay unchanged and a missing entry simply falls back to English.
 *
 *   const L = localizer(locale);
 *   L('Book a Demo')                       → string
 *   L('Explore {name}', { name: 'CAFM' })  → string with placeholders filled
 *   L(SOLUTION_STORIES[slug])              → deep copy with every known string translated
 */
import arData from './content-ar-data.json';
import arUi from './content-ar-ui.json';

const DICTS: Record<string, Record<string, string>> = {
    ar: { ...(arData as Record<string, string>), ...(arUi as Record<string, string>) },
};

type Vars = Record<string, string | number>;

const fill = (s: string, vars?: Vars) =>
    vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;

const cache = new WeakMap<object, Map<string, unknown>>();

function deep<T>(v: T, dict: Record<string, string>, locale: string): T {
    if (typeof v === 'string') return (dict[v] ?? v) as T;
    if (!v || typeof v !== 'object') return v;
    const hit = cache.get(v as object)?.get(locale);
    if (hit) return hit as T;
    const out = Array.isArray(v)
        ? v.map((x) => deep(x, dict, locale))
        : Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, deep(x, dict, locale)]));
    if (!cache.has(v as object)) cache.set(v as object, new Map());
    cache.get(v as object)!.set(locale, out);
    return out as T;
}

export type Localizer = {
    (s: string, vars?: Vars): string;
    <T extends object>(data: T): T;
};

export function localizer(locale: string): Localizer {
    const dict = DICTS[locale];
    return ((v: unknown, vars?: Vars) => {
        if (typeof v === 'string') return fill(dict?.[v] ?? v, vars);
        return dict ? deep(v, dict, locale) : v;
    }) as Localizer;
}
