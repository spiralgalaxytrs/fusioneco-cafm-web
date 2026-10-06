'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useScrollReveal, useCountUp } from '@/hooks/useAnimations';
import {
    IconWrench, IconZap, IconPackage, IconUsers, IconCamera, IconClipboard,
    IconBuilding, IconShoppingBag, IconHeart, IconHotel, IconLandmark, IconSettings,
    IconArrowRight, IconPlay, IconCheckCircle, IconTarget, IconTrendingUp,
    IconShield, IconBarChart, IconCalendar, IconSmartphone, IconLink,
    IconGlobe, IconHexagon, IconChevronDown, IconX, IconLayers,
    IconLock, IconServer, IconActivity, IconFileCheck,
    IconBox, IconSparkles, IconShoppingCart, IconHardHat, IconKey
} from '@/components/Icons';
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

/* ---- Scroll Reveal for Sections ---- */
function AnimatedH2({ text, className }: { text: string; className?: string }) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const words = text.split(' ');
    return (
        <h2 ref={ref} className={`${className || ''} ${isVisible ? styles.titleVisible : ''}`}>
            {words.map((word, i) => (
                <span key={i} className={styles.titleWord} style={{ transitionDelay: `${i * 0.05}s` }}>
                    {word}
                </span>
            ))}
        </h2>
    );
}

function AnimatedParagraph({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <p ref={ref} className={`${className || ''} ${styles.animatedParagraph} ${isVisible ? styles.paragraphVisible : ''}`} style={{ transitionDelay: `${delay}s` }}>
            {text}
        </p>
    );
}

interface StatProps {
    end: number;
    suffix: string;
    label: string;
    isVisible: boolean;
}

function AnimatedStat({ end, suffix, label, isVisible }: StatProps) {
    const count = useCountUp(end, 2000, isVisible);
    return (
        <div className={styles.statCard}>
            <div className={styles.statValue}>{count}{suffix}</div>
            <div className={styles.statLabel}>{label}</div>
        </div>
    );
}

export default function HomePageClient() {
    const t = useTranslations();
    const [activeModule, setActiveModule] = useState(0);
    const statsReveal = useScrollReveal();
    const modulesReveal = useScrollReveal();
    const capabilitiesReveal = useScrollReveal();
    const industriesReveal = useScrollReveal();
    const faqReveal = useScrollReveal();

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

            {/* ===== HERO — Full-width Centered with Typewriter ===== */}
            <section className={styles.hero} id="hero">
                <div className={styles.heroBackground}>
                    <div className={styles.heroGridPattern} />
                    <div className={styles.heroGlow1} />
                    <div className={styles.heroGlow2} />
                </div>

                <div className={`container ${styles.heroContent}`}>
                    <div className={styles.heroBadge}>
                        <span className={styles.heroBadgeDot} />
                        {t('hero.trustBadges')}
                    </div>

                    <h1 className={styles.heroTitle}>
                        <span className={styles.heroTitleLine1}>One Platform for</span>
                        <span className={styles.heroTitleLine2}>
                            <span className={styles.typewriterText}>{typedText}</span>
                            <span className={styles.typewriterCursor} />
                        </span>
                    </h1>

                    <p className={styles.heroSubtitle}>
                        {t('hero.subtitle')}
                    </p>

                    <div className={styles.heroCtas}>
                        <Link href="/book-demo" className={styles.heroCtaPrimary} id="hero-cta-primary">
                            {t('hero.cta')}
                            <IconArrowRight size={18} />
                        </Link>
                        <button className={styles.heroCtaSecondary}>
                            <span className={styles.playIcon}><IconPlay size={14} color="#fff" /></span>
                            {t('hero.ctaSecondary')}
                        </button>
                    </div>

                    {/* Floating Proof Cards */}
                    <div className={styles.heroProofCards}>
                        <div className={styles.proofCard}>
                            <div className={styles.proofIcon}><IconCheckCircle size={18} color="#10b981" /></div>
                            <div>
                                <div className={styles.proofValue}>500+</div>
                                <div className={styles.proofLabel}>Facilities Managed</div>
                            </div>
                        </div>
                        <div className={styles.proofCard}>
                            <div className={styles.proofIcon}><IconTrendingUp size={18} color="#f59e0b" /></div>
                            <div>
                                <div className={styles.proofValue}>98%</div>
                                <div className={styles.proofLabel}>PPM Compliance</div>
                            </div>
                        </div>
                        <div className={styles.proofCard}>
                            <div className={styles.proofIcon}><IconZap size={18} color="#8b5cf6" /></div>
                            <div>
                                <div className={styles.proofValue}>-32%</div>
                                <div className={styles.proofLabel}>Energy Savings</div>
                            </div>
                        </div>
                    </div>

                    {/* Dashboard Image Presentation */}
                    <div className={styles.heroDashboardPreview}>
                        <div className={styles.heroDashboardWrapper}>
                            <Image
                                src="/images/dashboard-hero.png"
                                alt="FusionEco CAFM Dashboard"
                                width={1200}
                                height={750}
                                className={styles.heroDashboardImg}
                                priority
                            />
                            <div className={styles.heroDashboardOverlay} />
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className={styles.scrollIndicator}>
                    <div className={styles.scrollLine} />
                    <span className={styles.scrollText}>Scroll</span>
                </div>
            </section>

            {/* ===== LOGO TRUST BAR ===== */}
            <section className={styles.trustBar}>
                <p className={styles.trustLabel}>Trusted by enterprise facility teams across the GCC</p>
                <div className={styles.marqueeContainer}>
                    <div className={styles.marqueeContent}>
                        {['ISO 27001 Certified', 'LEED Compatible', 'Vision 2030 Aligned', 'Estidama Standard', 'SIRA Approved', 'NCA Compliant'].map((badge, i) => (
                            <div key={`b1-${i}`} className={styles.trustBadge}>
                                <IconCheckCircle size={16} />
                                {badge}
                            </div>
                        ))}
                        {['ISO 27001 Certified', 'LEED Compatible', 'Vision 2030 Aligned', 'Estidama Standard', 'SIRA Approved', 'NCA Compliant'].map((badge, i) => (
                            <div key={`b2-${i}`} className={styles.trustBadge}>
                                <IconCheckCircle size={16} />
                                {badge}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== STATS ===== */}
            <section className={styles.stats} id="stats" ref={statsReveal.ref}>
                <div className="container">
                    <div className={`${styles.statsGrid} ${statsReveal.isVisible ? styles.revealed : ''}`}>
                        <AnimatedStat end={500} suffix="+" label={t('stats.assetsLabel')} isVisible={statsReveal.isVisible} />
                        <AnimatedStat end={32} suffix="%" label={t('stats.energyLabel')} isVisible={statsReveal.isVisible} />
                        <AnimatedStat end={98} suffix="%" label={t('stats.complianceLabel')} isVisible={statsReveal.isVisible} />
                    </div>
                </div>
            </section>

            {/* ===== AI & iBMS COMBINED POWER ===== */}
            <section className={`section section-light ${styles.aiSection}`} id="ai-power">
                <div className="container">
                    <div className={styles.aiLayout}>
                        <div className={styles.aiContent}>
                            <span className={styles.sectionTag}>
                                <IconZap size={14} />
                                Next-Gen Intelligence
                            </span>
                            <AnimatedH2 text="AI-Powered CAFM meets Smart iBMS" className={styles.aiTitle} />
                            <AnimatedParagraph
                                text="Don't settle for basic ticketing systems. FusionEco unifies your physical assets with IoT sensors and real-time building data, driving predictive maintenance powered by artificial intelligence."
                                className={styles.aiSubtitle}
                                delay={0.2}
                            />

                            <ul className={styles.aiFeatureList}>
                                <li>
                                    <div className={styles.aiFeatureIcon}><IconHexagon size={18} /></div>
                                    <div>
                                        <h4>Predictive Analytics</h4>
                                        <p>AI algorithms detect equipment anomalies before they fail, reducing downtime by up to 40%.</p>
                                    </div>
                                </li>
                                <li>
                                    <div className={styles.aiFeatureIcon}><IconLink size={18} /></div>
                                    <div>
                                        <h4>Native iBMS Integration</h4>
                                        <p>Connect directly to HVAC, BMS, and IoT sensors for automated work order generation based on live telemetry.</p>
                                    </div>
                                </li>
                                <li>
                                    <div className={styles.aiFeatureIcon}><IconSmartphone size={18} /></div>
                                    <div>
                                        <h4>Smart Energy Controls</h4>
                                        <p>Machine learning optimizes chiller efficiency and lighting schedules based on real-time occupancy data.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className={styles.aiVisual}>
                            <div className={styles.aiVisualCard}>
                                <div className={styles.aiVisualGlow} />
                                <div className={styles.aiVisualContent}>
                                    <Image
                                        src="/images/modules/iot-energy.png"
                                        alt="AI & iBMS Dashboard"
                                        width={500}
                                        height={450}
                                        className={styles.aiImage}
                                    />
                                    <div className={styles.aiFloatingBadge}>
                                        <IconZap size={16} color="#eab308" />
                                        <span>AI Optimizing Efficiency...</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== PROBLEM/SOLUTION ===== */}
            <section className={`section ${styles.problemSection}`} id="problem-solution">
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionTag}>
                            <IconTarget size={14} />
                            The Problem
                        </span>
                        <AnimatedH2 text={t('problem.title')} className="section-title" />
                        <AnimatedParagraph text="See how FusionEco replaces reactive chaos with proactive intelligence." className="section-subtitle" delay={0.2} />
                    </div>
                    <div className={styles.comparisonGrid}>
                        <div className={`${styles.comparisonCard} ${styles.oldWay}`}>
                            <div className={styles.comparisonHeader}>
                                <div className={styles.comparisonIcon}>
                                    <IconX size={16} color="#ef4444" />
                                </div>
                                <h3>{t('problem.oldWay')}</h3>
                            </div>
                            <ul className={styles.comparisonList}>
                                {(t.raw('problem.oldWayItems') as string[]).map((item: string, i: number) => (
                                    <li key={i}><span className={styles.xMark}>&times;</span>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.vsCircle}>VS</div>
                        <div className={`${styles.comparisonCard} ${styles.newWay}`}>
                            <div className={styles.comparisonHeader}>
                                <div className={`${styles.comparisonIcon} ${styles.greenIcon}`}>
                                    <IconCheckCircle size={16} color="#fff" />
                                </div>
                                <h3>{t('problem.newWay')}</h3>
                            </div>
                            <ul className={styles.comparisonList}>
                                {(t.raw('problem.newWayItems') as string[]).map((item: string, i: number) => (
                                    <li key={i}><span className={styles.checkMark}><IconCheckCircle size={14} color="var(--color-primary)" /></span>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== MODULES — Tabbed Showcase ===== */}
            <section className={`section section-light ${styles.modulesSection}`} id="modules" ref={modulesReveal.ref}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionTag}>
                            <IconLayers size={14} />
                            Platform
                        </span>
                        <AnimatedH2 text={t('modules.title')} className="section-title" />
                        <AnimatedParagraph text={t('modules.subtitle')} className="section-subtitle" delay={0.2} />
                    </div>

                    <div className={`${styles.bentoGrid} ${modulesReveal.isVisible ? styles.revealed : ''}`}>
                        {/* Main Large Feature */}
                        <div className={`${styles.bentoCard} ${styles.bentoLarge}`}>
                            <div className={styles.bentoContent}>
                                <div className={styles.bentoIcon} style={{ background: 'rgba(13, 148, 136, 0.15)', color: '#0d9488' }}>
                                    <IconLayers size={24} />
                                </div>
                                <h3>{t('modules.cafm.title')}</h3>
                                <p>{t('modules.cafm.desc')}</p>
                                <Link href="/solutions/cafm-software" className={styles.bentoLink}>
                                    Explore Core CAFM <IconArrowRight size={14} />
                                </Link>
                            </div>
                            <div className={styles.bentoVisualLarge}>
                                <Image src="/images/modules/cafm-ppm.png" alt="CAFM Software" fill style={{ objectFit: 'cover', objectPosition: 'left top' }} />
                            </div>
                        </div>

                        {/* Top Right Medium */}
                        <div className={`${styles.bentoCard} ${styles.bentoMedium}`}>
                            <div className={styles.bentoContent}>
                                <div className={styles.bentoIcon} style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#0ea5e9' }}>
                                    <IconSettings size={20} />
                                </div>
                                <h3>{t('modules.asset.title')}</h3>
                                <p>{t('modules.asset.desc')}</p>
                                <Link href="/solutions/asset-management" className={styles.bentoLink}>
                                    View Asset Management <IconArrowRight size={14} />
                                </Link>
                            </div>
                            <div className={styles.bentoVisualMedium}>
                                <Image src="/images/modules/asset-management.png" alt="Asset Management" fill style={{ objectFit: 'cover' }} />
                            </div>
                        </div>

                        {/* Bottom Right 1 */}
                        <div className={`${styles.bentoCard} ${styles.bentoSmall}`}>
                            <div className={styles.bentoContent}>
                                <div className={styles.bentoIcon} style={{ background: 'rgba(234, 179, 8, 0.15)', color: '#eab308' }}>
                                    <IconZap size={20} />
                                </div>
                                <h3>{t('modules.energy.title')}</h3>
                                <Link href="/solutions/iot-energy-management" className={styles.bentoLink}>
                                    View IoT & Energy <IconArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                        {/* Bottom Right 2 */}
                        <div className={`${styles.bentoCard} ${styles.bentoSmall}`}>
                            <div className={styles.bentoContent}>
                                <div className={styles.bentoIcon} style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}>
                                    <IconUsers size={20} />
                                </div>
                                <h3>{t('modules.vendor.title')}</h3>
                                <Link href="/solutions/vendor-management" className={styles.bentoLink}>
                                    View Vendors <IconArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== EXPANDED CAPABILITIES ===== */}
            <section className={`section ${styles.capabilitiesSection}`} id="capabilities" ref={capabilitiesReveal.ref}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionTag}><IconSparkles size={14} /> {t('capabilities.tag')}</span>
                        <AnimatedH2 text={t('capabilities.title')} className="section-title" />
                        <AnimatedParagraph text={t('capabilities.subtitle')} className="section-subtitle" delay={0.2} />
                    </div>

                    <div className={`${styles.whyGrid} ${styles.capabilitiesGrid} ${capabilitiesReveal.isVisible ? styles.revealed : ''}`}>
                        {capabilities.map((cap) => (
                            <Link key={cap.key} href={cap.href} className={`${styles.whyCard} ${styles.capabilityCard}`}>
                                <div className={styles.whyIconWrapper} style={{ background: `${cap.color}26`, color: cap.color }}>
                                    {cap.icon}
                                </div>
                                <h3>{t(`capabilities.${cap.key}.title`)}</h3>
                                <p>{t(`capabilities.${cap.key}.desc`)}</p>
                                <span className={styles.bentoLink}>
                                    {t('capabilities.explore')} <IconArrowRight size={14} />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== WHY FUSIONECO ===== */}
            <section className={`section ${styles.whySection}`} id="why-us">
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionTag}><IconShield size={14} /> The FusionEco Advantage</span>
                        <AnimatedH2 text="Why Middle Eastern Facilities Choose Us" className="section-title" />
                        <AnimatedParagraph text="We are not a generic global product. FusionEco is purpose-built for the unique regulatory and operational requirements of the GCC market." className="section-subtitle" delay={0.2} />
                    </div>

                    <div className={styles.whyGrid}>
                        <div className={styles.whyCard}>
                            <div className={styles.whyIconWrapper} style={{ background: 'rgba(13, 148, 136, 0.15)', color: '#0d9488' }}>
                                <IconGlobe size={24} />
                            </div>
                            <h3>Native Arabic & English Support</h3>
                            <p>Fully bilingual interface and reporting system. Perfect for diverse teams and local regulatory compliance.</p>
                        </div>
                        <div className={styles.whyCard}>
                            <div className={styles.whyIconWrapper} style={{ background: 'rgba(234, 179, 8, 0.15)', color: '#eab308' }}>
                                <IconShield size={24} />
                            </div>
                            <h3>GCC Compliance Ready</h3>
                            <p>Built-in support for UAE VAT, KSA E-Invoicing, SIRA protocols, and Estidama environmental standards.</p>
                        </div>
                        <div className={styles.whyCard}>
                            <div className={styles.whyIconWrapper} style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}>
                                <IconUsers size={24} />
                            </div>
                            <h3>Local Expertise & Hosting</h3>
                            <p>Data hosted locally in the UAE and KSA ensures absolute data sovereignty. Support teams based in Dubai and Riyadh.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== INDUSTRIES ===== */}
            <section className={`section ${styles.industriesSection}`} id="industries" ref={industriesReveal.ref}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionTag}><IconGlobe size={14} /> Industries</span>
                        <AnimatedH2 text={t('industries_section.title')} className="section-title" />
                        <AnimatedParagraph text={t('industries_section.subtitle')} className="section-subtitle" delay={0.2} />
                    </div>
                    <div className={`${styles.industriesGrid} ${industriesReveal.isVisible ? styles.revealed : ''}`}>
                        {industries.map((ind, i) => (
                            <Link key={ind.key} href={ind.href} className={styles.industryCard} style={{ animationDelay: `${i * 0.08}s` }}>
                                <span className={styles.industryIcon}>{ind.icon}</span>
                                <span className={styles.industryName}>{t(`industries.${ind.key}`)}</span>
                                <IconArrowRight size={16} className={styles.industryArrow} />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FAQ ===== */}
            <section className={`section section-light ${styles.faqSection}`} id="faq" ref={faqReveal.ref}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionTag}><IconShield size={14} /> FAQ</span>
                        <AnimatedH2 text={t('faq.title')} className="section-title" />
                        <AnimatedParagraph text="Everything you need to know about CAFM software and smart facility management." className="section-subtitle" delay={0.2} />
                    </div>
                    <div className={`${styles.faqGrid} ${faqReveal.isVisible ? styles.revealed : ''}`}>
                        {(t.raw('faq.items') as Array<{ q: string; a: string }>).map((item, i) => (
                            <details key={i} className={styles.faqItem} style={{ animationDelay: `${i * 0.06}s` }}>
                                <summary className={styles.faqQuestion}>
                                    <h3>{item.q}</h3>
                                    <IconChevronDown size={16} className={styles.faqChevron} />
                                </summary>
                                <div className={styles.faqAnswer}><p>{item.a}</p></div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA BANNER ===== */}
            <section className={styles.ctaBanner} id="cta-banner">
                <div className={styles.ctaBackground}>
                    <div className={styles.ctaGlow} />
                </div>
                <div className={`container ${styles.ctaContent}`}>
                    <h2 className={styles.ctaTitle}>{t('ctaBanner.title')}</h2>
                    <p className={styles.ctaSubtitle}>{t('ctaBanner.subtitle')}</p>
                    <Link href="/book-demo" className={styles.ctaBtn} id="cta-banner-button">
                        {t('ctaBanner.cta')}
                        <IconArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </>
    );
}
