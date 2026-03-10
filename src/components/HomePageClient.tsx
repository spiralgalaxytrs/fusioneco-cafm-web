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
    IconGlobe, IconHexagon, IconChevronDown, IconX, IconLayers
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
    const industriesReveal = useScrollReveal();
    const faqReveal = useScrollReveal();

    const typewriterWords = [
        'Maintenance',
        'Energy Monitoring',
        'Asset Tracking',
        'Vendor Management',
        'Smart Buildings',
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
                                <div className={styles.proofValue}>50+</div>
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
                </div>

                {/* Scroll Indicator */}
                <div className={styles.scrollIndicator}>
                    <div className={styles.scrollLine} />
                    <span className={styles.scrollText}>Scroll</span>
                </div>
            </section>

            {/* ===== LOGO TRUST BAR ===== */}
            <section className={styles.trustBar}>
                <div className="container">
                    <p className={styles.trustLabel}>Trusted by enterprise facility teams across the GCC</p>
                    <div className={styles.trustLogos}>
                        {['ISO 27001', 'LEED', 'Vision 2030', 'Estidama', 'WELL'].map((badge, i) => (
                            <div key={i} className={styles.trustBadge}>{badge}</div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== STATS ===== */}
            <section className={styles.stats} id="stats" ref={statsReveal.ref}>
                <div className="container">
                    <div className={`${styles.statsGrid} ${statsReveal.isVisible ? styles.revealed : ''}`}>
                        <AnimatedStat end={50} suffix="+" label={t('stats.assetsLabel')} isVisible={statsReveal.isVisible} />
                        <AnimatedStat end={32} suffix="%" label={t('stats.energyLabel')} isVisible={statsReveal.isVisible} />
                        <AnimatedStat end={98} suffix="%" label={t('stats.complianceLabel')} isVisible={statsReveal.isVisible} />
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

                    <div className={`${styles.modulesShowcase} ${modulesReveal.isVisible ? styles.revealed : ''}`}>
                        {/* Tab Bar */}
                        <div className={styles.modulesTabs}>
                            {modules.map((mod, i) => (
                                <button
                                    key={mod.key}
                                    className={`${styles.moduleTab} ${activeModule === i ? styles.activeTab : ''}`}
                                    onClick={() => setActiveModule(i)}
                                    style={activeModule === i ? { '--tab-color': mod.color } as React.CSSProperties : undefined}
                                >
                                    <span className={styles.moduleTabIcon} style={activeModule === i ? { backgroundColor: mod.color, color: '#fff' } : undefined}>
                                        {mod.icon}
                                    </span>
                                    <span className={styles.moduleTabLabel}>{t(`modules.${mod.key}.title`)}</span>
                                </button>
                            ))}
                        </div>

                        {/* Content */}
                        <div className={styles.moduleContent}>
                            <div className={styles.moduleInfo}>
                                <div className={styles.moduleIconLarge} style={{ backgroundColor: modules[activeModule].color }}>
                                    {modules[activeModule].icon}
                                </div>
                                <h3 className={styles.moduleTitle}>{t(`modules.${modules[activeModule].key}.title`)}</h3>
                                <p className={styles.moduleDesc}>{t(`modules.${modules[activeModule].key}.desc`)}</p>
                                <Link href={`/solutions/${activeModule === 0 ? 'cafm-software' : activeModule === 1 ? 'iot-energy-management' : activeModule === 2 ? 'asset-management' : activeModule === 3 ? 'vendor-management' : activeModule === 4 ? 'camera-health-monitoring' : 'cafm-software'}`} className={styles.moduleLink}>
                                    Learn more <IconArrowRight size={16} />
                                </Link>
                            </div>
                            <div className={styles.modulePreview}>
                                <div className={styles.previewImageWrapper}>
                                    <Image
                                        src={modules[activeModule].image}
                                        alt={t(`modules.${modules[activeModule].key}.title`)}
                                        width={560}
                                        height={400}
                                        className={styles.previewImage}
                                        priority={activeModule === 0}
                                    />
                                    <div className={styles.previewOverlay} style={{ background: `${modules[activeModule].color}15` }} />
                                </div>
                            </div>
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
