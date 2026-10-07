'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useState, useEffect, type CSSProperties, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import {
    IconWrench, IconZap, IconPackage, IconUsers, IconCamera, IconClipboard,
    IconBuilding, IconShoppingBag, IconHeart, IconHotel, IconLandmark, IconSettings,
    IconArrowRight, IconPlay, IconCheckCircle, IconTarget, IconTrendingUp,
    IconShield, IconBarChart, IconCalendar, IconSmartphone, IconLink,
    IconGlobe, IconHexagon, IconChevronDown, IconX, IconLayers,
    IconLock, IconServer, IconActivity, IconFileCheck,
    IconBox, IconSparkles, IconShoppingCart, IconHardHat, IconKey
} from '@/components/Icons';
import SplitWords from '@/components/SplitWords';
import styles from './HomePageClient.module.css';

/* ---- Typewriter Hook ---- */
function useTypewriter(words: string[], typingSpeed = 80, deletingSpeed = 40, pauseTime = 2000) {
    const [text, setText] = useState('');
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                setText(currentWord.slice(0, text.length + 1));
                if (text === currentWord) {
                    setTimeout(() => setIsDeleting(true), pauseTime);
                }
            } else {
                setText(currentWord.slice(0, text.length - 1));
                if (text === '') {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % words.length);
                }
            }
        }, isDeleting ? deletingSpeed : typingSpeed);

        return () => clearTimeout(timeout);
    }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

    return text;
}

/* ---- Section text (animated by components/ScrollAnimations) ---- */
function AnimatedH2({ text, className }: { text: string; className?: string }) {
    return (
        <h2 data-anim="words" className={className}>
            <SplitWords text={text} />
        </h2>
    );
}

function AnimatedParagraph({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
    return (
        <p data-anim="fade-up" data-anim-delay={delay || undefined} className={className}>
            {text}
        </p>
    );
}

function AnimatedStat({ value, label }: { value: string; label: string }) {
    return (
        <div className={styles.statCard}>
            <div className={styles.statValue} data-count>{value}</div>
            <div className={styles.statLabel}>{label}</div>
        </div>
    );
}

export default function HomePageClient() {
    const t = useTranslations();
    const [activeModule, setActiveModule] = useState(0);
    const reduceMotion = useReducedMotion();

    const typewriterWords = [
        'Maintenance',
        'Energy Monitoring',
        'Asset Tracking',
        'Vendor Management',
        'Smart Buildings',
        'Digital Twins',
        'AI Agents',
    ];
    const typedText = useTypewriter(typewriterWords, 70, 35, 1800);

    const modules = [
        { key: 'cafm', icon: <IconWrench size={22} />, color: '#0d9488', image: '/images/modules/cafm-ppm.png' },
        { key: 'energy', icon: <IconZap size={22} />, color: '#f59e0b', image: '/images/modules/iot-energy.png' },
        { key: 'asset', icon: <IconPackage size={22} />, color: '#6366f1', image: '/images/modules/asset-management.png' },
        { key: 'vendor', icon: <IconUsers size={22} />, color: '#ec4899', image: '/images/modules/vendor-management.png' },
        { key: 'camera', icon: <IconCamera size={22} />, color: '#8b5cf6', image: '/images/modules/camera-monitoring.png' },
        { key: 'complaint', icon: <IconClipboard size={22} />, color: '#ef4444', image: '/images/modules/complaint-management.png' },
    ];

    // Key Features: the platform modules whose descriptions aren't shown in the bento above
    const keyFeatureHrefs: Record<string, string | undefined> = {
        energy: '/solutions/iot-energy-management',
        vendor: '/solutions/vendor-management',
        camera: '/solutions/camera-health-monitoring',
    };
    const keyFeatures = modules.filter((m) => m.key !== 'cafm' && m.key !== 'asset');
    const activeFeature = keyFeatures[Math.min(activeModule, keyFeatures.length - 1)];
    const onFeatureKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
        const delta = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (!delta) return;
        e.preventDefault();
        const next = (i + delta + keyFeatures.length) % keyFeatures.length;
        setActiveModule(next);
        document.getElementById(`kf-tab-${keyFeatures[next].key}`)?.focus();
    };

    const capabilities = [
        { key: 'digitalTwin', icon: <IconBox size={24} />, color: '#0891b2', href: '/solutions/digital-twin' },
        { key: 'ai', icon: <IconSparkles size={24} />, color: '#7c3aed', href: '/solutions/ai-agents' },
        { key: 'ptw', icon: <IconFileCheck size={24} />, color: '#dc2626', href: '/solutions/permit-to-work' },
        { key: 'procurement', icon: <IconShoppingCart size={24} />, color: '#ea580c', href: '/solutions/procurement-management' },
        { key: 'c2o', icon: <IconHardHat size={24} />, color: '#ca8a04', href: '/solutions/construction-to-operations' },
        { key: 'accessControl', icon: <IconKey size={24} />, color: '#475569', href: '/solutions/access-control' },
    ];

    const industries = [
        { key: 'realEstate', icon: <IconBuilding size={24} />, href: '/industries/commercial-real-estate' },
        { key: 'malls', icon: <IconShoppingBag size={24} />, href: '/industries/shopping-malls' },
        { key: 'healthcare', icon: <IconHeart size={24} />, href: '/industries/hospitals-healthcare' },
        { key: 'hospitality', icon: <IconHotel size={24} />, href: '/industries/hotels-hospitality' },
        { key: 'government', icon: <IconLandmark size={24} />, href: '/industries/government-facilities' },
        { key: 'fmCompanies', icon: <IconSettings size={24} />, href: '/industries/fm-companies' },
    ];

    // FAQ Schema for AEO
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: t.raw('faq.items').map((item: { q: string; a: string }) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            {/* ===== HERO — editorial, start-aligned with typewriter ===== */}
            <section className={styles.hero} id="hero">
                <div className={styles.heroBackground} aria-hidden="true">
                    <div className={styles.heroGridPattern} />
                    <div className={styles.heroGlow1} />
                    <div className={styles.heroGlow2} />
                </div>

                <div className={`container ${styles.heroContent}`} data-anim-hero data-hero-intro>
                    <div className={styles.heroBadge} data-pt>
                        <span className={styles.heroBadgeDot} aria-hidden="true" />
                        {t('hero.trustBadges')}
                    </div>

                    <h1 className={styles.heroTitle} data-pt>
                        <span className={styles.heroTitleLine1}>One Platform for</span>
                        <span className={styles.heroTitleLine2}>
                            <span className={styles.typewriterText}>{typedText}</span>
                            <span className={styles.typewriterCursor} aria-hidden="true" />
                        </span>
                    </h1>

                    <div className={styles.heroLead} data-pt>
                        <p className={styles.heroSubtitle}>
                            {t('hero.subtitle')}
                        </p>

                        <div className={styles.heroCtas}>
                            <Link href="/book-demo" className={styles.heroCtaPrimary} id="hero-cta-primary">
                                {t('hero.cta')}
                                <span className={styles.arrowIcon} aria-hidden="true"><IconArrowRight size={18} /></span>
                            </Link>
                            <button type="button" className={styles.heroCtaSecondary}>
                                <span className={styles.playIcon} aria-hidden="true"><IconPlay size={14} color="#fff" /></span>
                                {t('hero.ctaSecondary')}
                            </button>
                        </div>
                    </div>

                    {/* Proof strip */}
                    <div className={styles.heroProofCards} data-pt>
                        <div className={styles.proofCard}>
                            <div className={styles.proofIcon} aria-hidden="true"><IconCheckCircle size={18} color="#10b981" /></div>
                            <div>
                                <div className={styles.proofValue}>500+</div>
                                <div className={styles.proofLabel}>Facilities Managed</div>
                            </div>
                        </div>
                        <div className={styles.proofCard}>
                            <div className={styles.proofIcon} aria-hidden="true"><IconTrendingUp size={18} color="#f59e0b" /></div>
                            <div>
                                <div className={styles.proofValue}>98%</div>
                                <div className={styles.proofLabel}>PPM Compliance</div>
                            </div>
                        </div>
                        <div className={styles.proofCard}>
                            <div className={styles.proofIcon} aria-hidden="true"><IconZap size={18} color="#8b5cf6" /></div>
                            <div>
                                <div className={styles.proofValue}>-32%</div>
                                <div className={styles.proofLabel}>Energy Savings</div>
                            </div>
                        </div>
                    </div>

                    {/* Dashboard Image Presentation */}
                    <div className={styles.heroDashboardPreview} data-hero-visual>
                        <div className={styles.heroDashboardWrapper} data-parallax="0.06">
                            <Image
                                src="/images/dashboard-hero.png"
                                alt="FusionEco CAFM Dashboard"
                                width={1200}
                                height={750}
                                className={styles.heroDashboardImg}
                                priority
                            />
                            <div className={styles.heroDashboardOverlay} aria-hidden="true" />
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className={styles.scrollIndicator} aria-hidden="true">
                    <div className={styles.scrollLine} />
                    <span className={styles.scrollText}>Scroll</span>
                </div>
            </section>

            {/* ===== LOGO TRUST BAR ===== */}
            <section className={styles.trustBar}>
                <div className={`container ${styles.trustInner}`}>
                    <p className={styles.trustLabel} data-anim="fade-in">Trusted by enterprise facility teams across the GCC</p>
                    <div className={styles.marqueeContainer} data-anim="fade-in" data-anim-delay="0.15">
                        <div className={styles.marqueeContent}>
                            {['ISO 27001 Certified', 'LEED Compatible', 'Vision 2030 Aligned', 'Estidama Standard', 'SIRA Approved', 'NCA Compliant'].map((badge, i) => (
                                <div key={`b1-${i}`} className={styles.trustBadge}>
                                    <span className={styles.trustBadgeIcon} aria-hidden="true"><IconCheckCircle size={16} /></span>
                                    {badge}
                                </div>
                            ))}
                            {['ISO 27001 Certified', 'LEED Compatible', 'Vision 2030 Aligned', 'Estidama Standard', 'SIRA Approved', 'NCA Compliant'].map((badge, i) => (
                                <div key={`b2-${i}`} className={styles.trustBadge} aria-hidden="true">
                                    <span className={styles.trustBadgeIcon} aria-hidden="true"><IconCheckCircle size={16} /></span>
                                    {badge}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== STATS — single bordered strip ===== */}
            <section className={styles.stats} id="stats">
                <div className="container">
                    <div className={styles.statsGrid} data-anim-stagger="pop">
                        <AnimatedStat value="500+" label={t('stats.assetsLabel')} />
                        <AnimatedStat value="32%" label={t('stats.energyLabel')} />
                        <AnimatedStat value="98%" label={t('stats.complianceLabel')} />
                    </div>
                </div>
            </section>

            {/* ===== AI & iBMS COMBINED POWER ===== */}
            <section className={`section section-light ${styles.aiSection}`} id="ai-power">
                <div className="container">
                    <div className="section-head">
                        <span className={`eyebrow ${styles.sectionTag}`} data-anim="slide-start">
                            <span className={styles.tagIcon} aria-hidden="true"><IconZap size={14} /></span>
                            Next-Gen Intelligence
                        </span>
                        <AnimatedH2 text="AI-Powered CAFM meets Smart iBMS" className="section-title" />
                        <AnimatedParagraph
                            text="Don't settle for basic ticketing systems. FusionEco unifies your physical assets with IoT sensors and real-time building data, driving predictive maintenance powered by artificial intelligence."
                            className="section-subtitle"
                            delay={0.2}
                        />
                    </div>

                    <div className={styles.aiLayout}>
                        <ul className={styles.aiFeatureList} data-anim-stagger="slide">
                            <li>
                                <div className={styles.aiFeatureIcon} aria-hidden="true"><IconHexagon size={18} /></div>
                                <div>
                                    <h4>Predictive Analytics</h4>
                                    <p>AI algorithms detect equipment anomalies before they fail, reducing downtime by up to 40%.</p>
                                </div>
                            </li>
                            <li>
                                <div className={styles.aiFeatureIcon} aria-hidden="true"><IconLink size={18} /></div>
                                <div>
                                    <h4>Native iBMS Integration</h4>
                                    <p>Connect directly to HVAC, BMS, and IoT sensors for automated work order generation based on live telemetry.</p>
                                </div>
                            </li>
                            <li>
                                <div className={styles.aiFeatureIcon} aria-hidden="true"><IconSmartphone size={18} /></div>
                                <div>
                                    <h4>Smart Energy Controls</h4>
                                    <p>Machine learning optimizes chiller efficiency and lighting schedules based on real-time occupancy data.</p>
                                </div>
                            </li>
                        </ul>
                        <div className={styles.aiVisual} data-anim="slide-end">
                            <div className={styles.aiVisualCard}>
                                <div className={styles.aiVisualGlow} aria-hidden="true" />
                                <div className={styles.aiVisualContent}>
                                    <Image
                                        src="/images/modules/iot-energy.png"
                                        alt="AI & iBMS Dashboard"
                                        width={500}
                                        height={450}
                                        className={styles.aiImage}
                                        data-parallax="float"
                                    />
                                    <div className={styles.aiFloatingBadge}>
                                        <span className={styles.aiBadgeIcon} aria-hidden="true"><IconZap size={16} color="#eab308" /></span>
                                        <span>AI Optimizing Efficiency...</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== PROBLEM/SOLUTION — two contrasting columns ===== */}
            <section className={`section ${styles.problemSection}`} id="problem-solution">
                <div className="container">
                    <div className="section-head">
                        <span className={`eyebrow ${styles.sectionTag}`}>
                            <span className={styles.tagIcon} aria-hidden="true"><IconTarget size={14} /></span>
                            The Problem
                        </span>
                        <AnimatedH2 text={t('problem.title')} className="section-title" />
                        <AnimatedParagraph text="See how FusionEco replaces reactive chaos with proactive intelligence." className="section-subtitle" delay={0.2} />
                    </div>
                    <div className={styles.comparisonGrid} data-anim-stagger="alt">
                        <div className={`${styles.comparisonCard} ${styles.oldWay}`}>
                            <div className={styles.comparisonHeader}>
                                <div className={styles.comparisonIcon} aria-hidden="true">
                                    <IconX size={16} color="#ef4444" />
                                </div>
                                <h3>{t('problem.oldWay')}</h3>
                            </div>
                            <ul className={styles.comparisonList}>
                                {(t.raw('problem.oldWayItems') as string[]).map((item: string, i: number) => (
                                    <li key={i}><span className={styles.xMark} aria-hidden="true">&times;</span>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.vsCircle} aria-hidden="true" data-anim="scale" data-anim-delay="0.25">VS</div>
                        <div className={`${styles.comparisonCard} ${styles.newWay}`}>
                            <div className={styles.comparisonHeader}>
                                <div className={`${styles.comparisonIcon} ${styles.greenIcon}`} aria-hidden="true">
                                    <IconCheckCircle size={16} color="#fff" />
                                </div>
                                <h3>{t('problem.newWay')}</h3>
                            </div>
                            <ul className={styles.comparisonList}>
                                {(t.raw('problem.newWayItems') as string[]).map((item: string, i: number) => (
                                    <li key={i}><span className={styles.checkMark} aria-hidden="true"><IconCheckCircle size={14} color="var(--color-primary)" /></span>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== MODULES — Bento ===== */}
            <section className={`section section-light ${styles.modulesSection}`} id="modules">
                <div className="container">
                    <div className="section-head">
                        <span className={`eyebrow ${styles.sectionTag}`}>
                            <span className={styles.tagIcon} aria-hidden="true"><IconLayers size={14} /></span>
                            Platform
                        </span>
                        <AnimatedH2 text={t('modules.title')} className="section-title" />
                        <AnimatedParagraph text={t('modules.subtitle')} className="section-subtitle" delay={0.2} />
                    </div>

                    <div className={styles.bentoGrid} data-anim-stagger="tilt">
                        {/* Main Large Feature */}
                        <div className={`${styles.bentoCard} ${styles.bentoLarge}`}>
                            <div className={styles.bentoContent}>
                                <div aria-hidden="true" className={styles.bentoIcon} style={{ background: 'rgba(13, 148, 136, 0.15)', color: '#0d9488' }}>
                                    <IconLayers size={24} />
                                </div>
                                <h3>{t('modules.cafm.title')}</h3>
                                <p>{t('modules.cafm.desc')}</p>
                                <Link href="/solutions/cafm-software" className={styles.bentoLink}>
                                    Explore Core CAFM <span className={styles.arrowIcon} aria-hidden="true"><IconArrowRight size={14} /></span>
                                </Link>
                            </div>
                            <div className={styles.bentoVisualLarge} data-anim="clip" data-anim-delay="0.15">
                                <Image data-parallax src="/images/modules/cafm-ppm.png" alt="CAFM Software" fill style={{ objectFit: 'cover', objectPosition: 'left top' }} />
                            </div>
                        </div>

                        {/* Top Right Medium */}
                        <div className={`${styles.bentoCard} ${styles.bentoMedium}`}>
                            <div className={styles.bentoContent}>
                                <div aria-hidden="true" className={styles.bentoIcon} style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#0ea5e9' }}>
                                    <IconSettings size={20} />
                                </div>
                                <h3>{t('modules.asset.title')}</h3>
                                <p>{t('modules.asset.desc')}</p>
                                <Link href="/solutions/asset-management" className={styles.bentoLink}>
                                    View Asset Management <span className={styles.arrowIcon} aria-hidden="true"><IconArrowRight size={14} /></span>
                                </Link>
                            </div>
                            <div className={styles.bentoVisualMedium} data-anim="clip" data-anim-delay="0.25">
                                <Image data-parallax src="/images/modules/asset-management.png" alt="Asset Management" fill style={{ objectFit: 'cover' }} />
                            </div>
                        </div>

                        {/* Bottom Right 1 */}
                        <div className={`${styles.bentoCard} ${styles.bentoSmall}`}>
                            <div className={styles.bentoContent}>
                                <div aria-hidden="true" className={styles.bentoIcon} style={{ background: 'rgba(234, 179, 8, 0.15)', color: '#eab308' }}>
                                    <IconZap size={20} />
                                </div>
                                <h3>{t('modules.energy.title')}</h3>
                                <Link href="/solutions/iot-energy-management" className={styles.bentoLink}>
                                    View IoT & Energy <span className={styles.arrowIcon} aria-hidden="true"><IconArrowRight size={14} /></span>
                                </Link>
                            </div>
                        </div>
                        {/* Bottom Right 2 */}
                        <div className={`${styles.bentoCard} ${styles.bentoSmall}`}>
                            <div className={styles.bentoContent}>
                                <div aria-hidden="true" className={styles.bentoIcon} style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}>
                                    <IconUsers size={20} />
                                </div>
                                <h3>{t('modules.vendor.title')}</h3>
                                <Link href="/solutions/vendor-management" className={styles.bentoLink}>
                                    View Vendors <span className={styles.arrowIcon} aria-hidden="true"><IconArrowRight size={14} /></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== KEY FEATURES — tabs (start) + panel (end) ===== */}
            <section className={`section ${styles.keyFeaturesSection}`} id="key-features">
                <div className="container">
                    <div className="section-head">
                        <AnimatedH2 text={t('keyFeatures.title')} className="section-title" />
                    </div>

                    <div className={styles.kfLayout}>
                        <div className={styles.kfTabs} role="tablist" aria-orientation="vertical" aria-label={t('keyFeatures.title')} data-anim-stagger="slide">
                            {keyFeatures.map((m, i) => {
                                const selected = m.key === activeFeature.key;
                                return (
                                    <button
                                        key={m.key}
                                        type="button"
                                        role="tab"
                                        id={`kf-tab-${m.key}`}
                                        aria-selected={selected}
                                        aria-controls="kf-panel"
                                        tabIndex={selected ? 0 : -1}
                                        className={`${styles.kfTab} ${selected ? styles.kfTabActive : ''}`}
                                        style={{ '--kf': m.color } as CSSProperties}
                                        onClick={() => setActiveModule(i)}
                                        onKeyDown={(e) => onFeatureKey(e, i)}
                                    >
                                        <span className={styles.kfTabIcon} aria-hidden="true">{m.icon}</span>
                                        <span className={styles.kfTabTitle}>{t(`modules.${m.key}.title`)}</span>
                                        <span className={styles.kfTabArrow} aria-hidden="true"><IconArrowRight size={16} /></span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className={styles.kfPanelFrame} data-anim="clip">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={activeFeature.key}
                                    id="kf-panel"
                                    role="tabpanel"
                                    aria-labelledby={`kf-tab-${activeFeature.key}`}
                                    className={styles.kfPanel}
                                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                                    transition={{ duration: reduceMotion ? 0.01 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <motion.div
                                        className={styles.kfVisual}
                                        initial={reduceMotion ? false : { scale: 1.05 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                    >
                                        <Image src={activeFeature.image} alt={t(`modules.${activeFeature.key}.title`)} fill sizes="(max-width: 1023px) 100vw, 640px" style={{ objectFit: 'cover', objectPosition: 'left top' }} />
                                    </motion.div>
                                    <div className={styles.kfBody}>
                                        <div aria-hidden="true" className={styles.bentoIcon} style={{ background: `${activeFeature.color}26`, color: activeFeature.color }}>
                                            {activeFeature.icon}
                                        </div>
                                        <h3>{t(`modules.${activeFeature.key}.title`)}</h3>
                                        <p>{t(`modules.${activeFeature.key}.desc`)}</p>
                                        {keyFeatureHrefs[activeFeature.key] && (
                                            <Link href={keyFeatureHrefs[activeFeature.key]!} className={styles.bentoLink}>
                                                {t('capabilities.explore')} <span className={styles.arrowIcon} aria-hidden="true"><IconArrowRight size={14} /></span>
                                            </Link>
                                        )}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== EXPANDED CAPABILITIES — asymmetric bento ===== */}
            <section className={`section ${styles.capabilitiesSection}`} id="capabilities">
                <div className="container">
                    <div className="section-head">
                        <span className={`eyebrow ${styles.sectionTag}`}><span className={styles.tagIcon} aria-hidden="true"><IconSparkles size={14} /></span> {t('capabilities.tag')}</span>
                        <AnimatedH2 text={t('capabilities.title')} className="section-title" />
                        <AnimatedParagraph text={t('capabilities.subtitle')} className="section-subtitle" delay={0.2} />
                    </div>

                    <div className="bento" data-anim-stagger="rise">
                        {capabilities.map((cap) => (
                            <Link key={cap.key} href={cap.href} className={`ui-card ${styles.capabilityCard}`}>
                                <div aria-hidden="true" className={`icon-tile ${styles.tintTile}`} style={{ background: `${cap.color}1f`, color: cap.color }}>
                                    {cap.icon}
                                </div>
                                <h3>{t(`capabilities.${cap.key}.title`)}</h3>
                                <p>{t(`capabilities.${cap.key}.desc`)}</p>
                                <span className={styles.bentoLink}>
                                    {t('capabilities.explore')} <span className={styles.arrowIcon} aria-hidden="true"><IconArrowRight size={14} /></span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== WHY FUSIONECO — numbered cards ===== */}
            <section className={`section ${styles.whySection}`} id="why-us">
                <div className="container">
                    <div className="section-head">
                        <span className={`eyebrow ${styles.sectionTag}`}><span className={styles.tagIcon} aria-hidden="true"><IconShield size={14} /></span> The FusionEco Advantage</span>
                        <AnimatedH2 text="Why Middle Eastern Facilities Choose Us" className="section-title" />
                        <AnimatedParagraph text="We are not a generic global product. FusionEco is purpose-built for the unique regulatory and operational requirements of the GCC market." className="section-subtitle" delay={0.2} />
                    </div>

                    <div className={styles.whyGrid} data-anim-stagger="pop">
                        <div className={`ui-card ${styles.whyCard}`}>
                            <div aria-hidden="true" className={`icon-tile ${styles.tintTile}`} style={{ background: 'rgba(13, 148, 136, 0.15)', color: '#0d9488' }}>
                                <IconGlobe size={24} />
                            </div>
                            <h3>Native Arabic & English Support</h3>
                            <p>Fully bilingual interface and reporting system. Perfect for diverse teams and local regulatory compliance.</p>
                        </div>
                        <div className={`ui-card ${styles.whyCard}`}>
                            <div aria-hidden="true" className={`icon-tile ${styles.tintTile}`} style={{ background: 'rgba(234, 179, 8, 0.15)', color: '#eab308' }}>
                                <IconShield size={24} />
                            </div>
                            <h3>GCC Compliance Ready</h3>
                            <p>Built-in support for UAE VAT, KSA E-Invoicing, SIRA protocols, and Estidama environmental standards.</p>
                        </div>
                        <div className={`ui-card ${styles.whyCard}`}>
                            <div aria-hidden="true" className={`icon-tile ${styles.tintTile}`} style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}>
                                <IconUsers size={24} />
                            </div>
                            <h3>Local Expertise & Hosting</h3>
                            <p>Data hosted locally in the UAE and KSA ensures absolute data sovereignty. Support teams based in Dubai and Riyadh.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== INDUSTRIES — list rows ===== */}
            <section className={`section ${styles.industriesSection}`} id="industries">
                <div className="container">
                    <div className="section-head">
                        <span className={`eyebrow ${styles.sectionTag}`}><span className={styles.tagIcon} aria-hidden="true"><IconGlobe size={14} /></span> Industries</span>
                        <AnimatedH2 text={t('industries_section.title')} className="section-title" />
                        <AnimatedParagraph text={t('industries_section.subtitle')} className="section-subtitle" delay={0.2} />
                    </div>
                    <div className={styles.industriesGrid} data-anim-stagger="list">
                        {industries.map((ind) => (
                            <Link key={ind.key} href={ind.href} className={styles.industryCard}>
                                <span className={styles.industryIcon} aria-hidden="true">{ind.icon}</span>
                                <span className={styles.industryName}>{t(`industries.${ind.key}`)}</span>
                                <span className={styles.industryArrow} aria-hidden="true"><IconArrowRight size={16} /></span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FAQ — sticky head + accordion ===== */}
            <section className={`section section-light ${styles.faqSection}`} id="faq">
                <div className="container split-layout">
                    <div className="split-aside">
                        <div className="section-head">
                            <span className={`eyebrow ${styles.sectionTag}`}><span className={styles.tagIcon} aria-hidden="true"><IconShield size={14} /></span> FAQ</span>
                            <AnimatedH2 text={t('faq.title')} className="section-title" />
                            <AnimatedParagraph text="Everything you need to know about CAFM software and smart facility management." className="section-subtitle" delay={0.2} />
                        </div>
                    </div>
                    <div className="split-main">
                        <div className={styles.faqGrid} data-anim-stagger="list">
                            {(t.raw('faq.items') as Array<{ q: string; a: string }>).map((item, i) => (
                                <details key={i} className={styles.faqItem}>
                                    <summary className={styles.faqQuestion}>
                                        <h3>{item.q}</h3>
                                        <span className={styles.faqChevronWrap} aria-hidden="true"><IconChevronDown size={16} className={styles.faqChevron} /></span>
                                    </summary>
                                    <div className={styles.faqAnswer}><p>{item.a}</p></div>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== CTA BANNER — ink split band ===== */}
            <section className={styles.ctaBanner} id="cta-banner">
                <div className="container">
                    <div className="cta-band" data-anim="panel">
                        <div className={styles.ctaGlow} aria-hidden="true" data-parallax-x />
                        <div className="cta-band__copy">
                            <h2 className={styles.ctaTitle} data-anim="fade-up">{t('ctaBanner.title')}</h2>
                            <p className={styles.ctaSubtitle} data-anim="fade-up" data-anim-delay="0.1">{t('ctaBanner.subtitle')}</p>
                        </div>
                        <div className="cta-band__actions" data-anim="scale" data-anim-delay="0.2">
                            <Link href="/book-demo" className={styles.ctaBtn} id="cta-banner-button">
                                {t('ctaBanner.cta')}
                                <span className={styles.arrowIcon} aria-hidden="true"><IconArrowRight size={18} /></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
