'use client';

/**
 * ArchitectureTiers — 3D-style tiered architecture diagram.
 * Nodes are grouped into conceptual tiers (Input → Platform → Output).
 * Each tier sits on a raised "shelf" with progressive depth.
 * The FusionEco platform node glows with the brand gradient.
 */
import { useState } from 'react';
import Image from 'next/image';
import Pictogram from '@/components/Pictogram';
import s from './ArchitectureTiers.module.css';

interface Node {
    title: string;
    items: string[];
    pictogram: string;
    platform?: boolean;
}

interface Props {
    nodes: Node[];
    label?: string;
    /** Three tiers side by side (Input → Platform → Output) for a half-width column. */
    compact?: boolean;
}

// Product imagery per node (same order as ARCHITECTURE)
const NODE_IMAGES = [
    '/images/platform/solar.webp',
    '/images/platform/energy-meters.webp',
    '/images/platform/hvac-ahu.webp',
    '/images/platform/integrations.webp',
    '/images/platform/benchmarking.webp',
    '/images/platform/work-orders.webp',
    '/images/platform/carbon.webp',
];

// Group the 7 ARCHITECTURE nodes into 3 tiers
const TIER_LABELS = ['Input layer', 'FusionEco platform', 'Output layer'];
const TIER_INDICES = [
    [0, 1, 2],   // Energy sources, Meters & sensors, Building systems
    [3],          // FusionEco platform (center hero)
    [4, 5, 6],   // Analytics, Action, Outcomes
];

export default function ArchitectureTiers({ nodes, label, compact }: Props) {
    const [hovered, setHovered] = useState<number | null>(null);

    if (!nodes || nodes.length === 0) return null;

    return (
        <div className={`${s.root} ${compact ? s.compact : ''}`} aria-label={label ?? 'Connected energy architecture'}>
            {/* Decorative background grid lines */}
            <div className={s.gridLines} aria-hidden="true">
                {Array.from({ length: 6 }).map((_, i) => <span key={i} className={s.gridLine} />)}
            </div>

            {TIER_INDICES.map((indices, tierIdx) => {
                const isPlatform = tierIdx === 1;
                return (
                    <div
                        key={TIER_LABELS[tierIdx]}
                        className={`${s.tier} ${isPlatform ? s.tierPlatform : tierIdx === 0 ? s.tierInput : s.tierOutput}`}
                    >
                        {/* Tier label */}
                        <span className={`${s.tierLabel} ${isPlatform ? s.tierLabelPlatform : ''}`} aria-hidden="true">
                            {TIER_LABELS[tierIdx]}
                        </span>

                        {/* Connector arrows between tiers */}
                        {tierIdx < TIER_INDICES.length - 1 && (
                            <div className={s.tierArrow} aria-hidden="true">
                                <span className={s.tierArrowLine} />
                                <span className={s.tierArrowHead} />
                            </div>
                        )}

                        {/* Shelf surface */}
                        <div className={s.shelf}>
                            {indices.map((nodeIdx) => {
                                const node = nodes[nodeIdx];
                                if (!node) return null;
                                const isActive = hovered === nodeIdx;
                                return (
                                    <div
                                        key={node.title}
                                        className={`${s.card} ${node.platform ? s.cardPlatform : ''} ${isActive ? s.cardHovered : ''}`}
                                        onMouseEnter={() => setHovered(nodeIdx)}
                                        onMouseLeave={() => setHovered(null)}
                                    >
                                        {/* Card face */}
                                        <div className={s.cardFace}>
                                            {NODE_IMAGES[nodeIdx] && (
                                                <span className={s.cardImg} aria-hidden="true">
                                                    <Image src={NODE_IMAGES[nodeIdx]} alt="" fill sizes="(max-width: 899px) 60vw, 360px" className={s.cardImgEl} />
                                                </span>
                                            )}
                                            <span className={`${s.cardPict} ${node.platform ? s.cardPictPlatform : ''}`}>
                                                <Pictogram name={node.pictogram} size={node.platform ? 32 : 26} />
                                            </span>
                                            <strong className={s.cardTitle}>{node.title}</strong>
                                            <ul className={s.cardItems}>
                                                {node.items.map((item) => (
                                                    <li key={item} className={s.cardItem}>
                                                        <span className={s.dot} aria-hidden="true" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        {/* 3D bottom edge */}
                                        <div className={`${s.cardEdge} ${node.platform ? s.cardEdgePlatform : ''}`} aria-hidden="true" />
                                        {/* Glow for platform */}
                                        {node.platform && <div className={s.platformGlow} aria-hidden="true" />}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
