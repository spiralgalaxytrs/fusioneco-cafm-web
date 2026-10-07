import { getIcon } from '@/utils/iconMap';
import type { SolutionData } from '@/data/solutions';
import styles from './Visuals.module.css';

/** Data sources that feed each solution (icon keys only — no extra copy). */
const INPUTS: Record<string, [string, string, string]> = {
    'cafm-software': ['building', 'users', 'cpu'],
    'preventive-maintenance': ['calendar', 'wrench', 'smartphone'],
    'iot-energy-management': ['zap', 'thermometer', 'wind'],
    'asset-management': ['package', 'smartphone', 'file-text'],
    'vendor-management': ['users', 'clipboard', 'dollar-sign'],
    'camera-health-monitoring': ['camera', 'server', 'bell'],
    'smart-building-management': ['cpu', 'wind', 'lock'],
    'digital-twin': ['box', 'activity', 'camera'],
    'ai-agents': ['file-text', 'smartphone', 'activity'],
    'permit-to-work': ['clipboard', 'lock', 'user-check'],
    'procurement-management': ['send', 'file-check', 'package'],
    'construction-to-operations': ['hard-hat', 'database', 'file-text'],
    'access-control': ['key', 'users', 'bell'],
};

const ROWS = [16.67, 50, 83.33];

/**
 * Hero schematic: sources → solution core → first three outcomes.
 * Outcome labels reuse the solution's own feature titles.
 */
export function SolutionSchematic({ solution }: { solution: SolutionData }) {
    const inputs = INPUTS[solution.slug] ?? ['building', 'cpu', 'users'];
    const outcomes = solution.features.slice(0, 3);

    return (
        <div className={styles.schematic} aria-hidden="true">
            <div className={styles.schematicBar}>
                <span />
                <span />
                <span />
                <em className={styles.schematicLive}>Live</em>
            </div>

            <div className={styles.schematicGrid}>
                <div className={styles.sCol}>
                    {inputs.map((icon) => (
                        <span key={icon} className={styles.sInput}>{getIcon(icon, 20)}</span>
                    ))}
                </div>

                <svg className={styles.sWire} viewBox="0 0 100 100" preserveAspectRatio="none">
                    {ROWS.map((y) => (
                        <g key={y}>
                            <path className={styles.wireBase} d={`M0,${y} C55,${y} 45,50 100,50`} />
                            <path className={`${styles.wireLive} ${styles.flow}`} d={`M0,${y} C55,${y} 45,50 100,50`} />
                        </g>
                    ))}
                </svg>

                <div className={styles.sCore}>
                    <span className={styles.coreRing} />
                    <span className={styles.coreRing} />
                    <span className={styles.coreTile} style={{ background: solution.gradient }}>
                        {getIcon(solution.icon, 34, '#fff')}
                    </span>
                </div>

                <svg className={styles.sWire} viewBox="0 0 100 100" preserveAspectRatio="none">
                    {ROWS.map((y) => (
                        <g key={y}>
                            <path className={styles.wireBase} d={`M0,50 C55,50 45,${y} 100,${y}`} />
                            <path className={`${styles.wireLive} ${styles.flow}`} d={`M0,50 C55,50 45,${y} 100,${y}`} />
                        </g>
                    ))}
                </svg>

                <div className={styles.sCol}>
                    {outcomes.map((f) => (
                        <div key={f.title} className={styles.sOutput}>
                            <span className={styles.sOutputIcon}>{getIcon(f.icon, 15)}</span>
                            <span>{f.title}</span>
                            <span className={styles.sOutputCheck} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/** Ordered keyword → pictogram rules for "How It Works" step titles. First match wins. */
const STEP_RULES: [RegExp, string][] = [
    [/vendor/i, 'users'],
    [/onboard|import|upload|collect/i, 'database'],
    [/install/i, 'thermometer'],
    [/connect|integrat/i, 'link'],
    [/configure|define|set |agree|assess|grants/i, 'settings'],
    [/tag/i, 'smartphone'],
    [/^map/i, 'layers'],
    [/request|assign|dispatch|ask/i, 'send'],
    [/quote|compare|order|receive/i, 'shopping-cart'],
    [/invoice/i, 'dollar-sign'],
    [/validate|close|hand over|complete/i, 'check-circle'],
    [/approve|isolate/i, 'shield'],
    [/work safely/i, 'hard-hat'],
    [/muster/i, 'users'],
    [/maintain/i, 'wrench'],
    [/monitor|track|events/i, 'activity'],
    [/see|simulate/i, 'box'],
    [/go live/i, 'zap'],
    [/predict|report|analy|optimi|scale|improve|save/i, 'trending-up'],
    [/auto/i, 'zap'],
];

export function stepIcon(title: string): string {
    return STEP_RULES.find(([re]) => re.test(title))?.[1] ?? 'check-circle';
}

export function StepGlyph({ title }: { title: string }) {
    return (
        <span className={styles.stepGlyph} aria-hidden="true">
            {getIcon(stepIcon(title), 22, '#fff')}
        </span>
    );
}
