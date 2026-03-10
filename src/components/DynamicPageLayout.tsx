'use client';

import React, { useRef } from 'react';
import { useScrollReveal, useCountUp } from '@/hooks/useAnimations';
import { Link } from '@/i18n/routing';
import { getIcon } from '@/utils/iconMap';
import {
    IconChevronDown, IconAlertCircle, IconCheckCircle, IconArrowRight
} from '@/components/Icons';
import styles from './DynamicPageLayout.module.css';

export interface DynamicPageProps {
    title: string;
    description: string;
    gradient: string;
    icon: string;
    breadcrumbs: { label: string; href?: string }[];

    // For Split Problem/Solution Section
    problemTitle?: string;
    problems?: string[];
    solutionTitle?: string;
    solutions?: string[];

    // For ROI / Stats Section
    stats?: { value: string; label: string }[];

    // For Core Features
    featuresTitle?: string;
    featuresSubtitle?: string;
    features?: { icon: string; title: string; desc: string }[];

    // For How It Works
    howItWorksTitle?: string;
    howItWorks?: { step: string; title: string; desc: string }[];

    // FAQs
    faqsTitle?: string;
    faqs?: { q: string; a: string }[];

    // Chips (for modules/tags)
    chipsTitle?: string;
    chips?: string[];

    // Related
    relatedTitle?: string;
    relatedLinks?: { title: string; desc: string; href: string; icon: string; gradient: string }[];
}

export default function DynamicPageLayout(props: DynamicPageProps) {
    const {
        title, description, gradient, icon, breadcrumbs,
        problemTitle = "The Challenges", problems,
        solutionTitle = "The FusionEco Advantage", solutions,
        stats,
        featuresTitle = "Core Capabilities", featuresSubtitle, features,
        howItWorksTitle = "How It Works", howItWorks,
        faqsTitle = "Frequently Asked Questions", faqs,
        chipsTitle = "Included Modules", chips,
        relatedTitle = "Explore More", relatedLinks
    } = props;

    // Animation Hooks
    const splitReveal = useScrollReveal({ threshold: 0.1 });
    const statsReveal = useScrollReveal({ threshold: 0.2 });
    const featuresReveal = useScrollReveal({ threshold: 0.1 });
    const stepsReveal = useScrollReveal({ threshold: 0.1 });

    return (
        <main className={styles.main}>
            {/* 1. Hero Section */}
            <section className={styles.heroSection}>
                <div className={styles.heroBg} />
                <div className={styles.heroGlow} style={{ background: gradient }} />

                <div className={`container ${styles.heroContent}`}>
                    <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                        {breadcrumbs.map((crumb, idx) => (
                            <React.Fragment key={idx}>
                                {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
                                {idx < breadcrumbs.length - 1 && <span className={styles.breadcrumbDivider}>/</span>}
                            </React.Fragment>
                        ))}
                    </nav>

                    <div className={styles.heroIconWrapper} style={{ background: gradient }}>
                        {getIcon(icon, 32, '#fff')}
                    </div>

                    <h1 className={styles.heroTitle}>{title}</h1>
                    <p className={styles.heroDesc}>{description}</p>

                    <div className={styles.heroActions}>
                        <Link href="/book-demo" className={styles.heroBtnPrimary}>
                            Book a Live Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. Stats / ROI Bar (Optional) */}
            {stats && stats.length > 0 && (
                <section className={styles.statsSection} ref={statsReveal.ref}>
                    <div className="container">
                        <div className={`${styles.statsGrid} ${statsReveal.isVisible ? styles.revealed : ''}`}>
                            {stats.map((stat, i) => (
                                <div key={i} className={styles.statCard} style={{ animationDelay: `${i * 0.1}s` }}>
                                    <h3 className={styles.statValue}>{stat.value}</h3>
                                    <p className={styles.statLabel}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 3. The Problem vs The Solution (Optional) */}
            {(problems || solutions) && (
                <section className={`section ${styles.splitSection}`} ref={splitReveal.ref}>
                    <div className="container">
                        <div className={`${styles.splitGrid} ${splitReveal.isVisible ? styles.revealed : ''}`}>

                            {/* Problems Side */}
                            {problems && problems.length > 0 && (
                                <div className={styles.problemSide}>
                                    <div className={styles.splitHeader}>
                                        <div className={styles.splitIconBad}><IconAlertCircle size={24} /></div>
                                        <h2>{problemTitle}</h2>
                                    </div>
                                    <ul className={styles.splitList}>
                                        {problems.map((p, i) => (
                                            <li key={i}>
                                                <span className={styles.listBulletBad}></span>
                                                {p}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Solutions Side */}
                            {solutions && solutions.length > 0 && (
                                <div className={styles.solutionSide}>
                                    <div className={styles.splitHeader}>
                                        <div className={styles.splitIconGood}><IconCheckCircle size={24} /></div>
                                        <h2>{solutionTitle}</h2>
                                    </div>
                                    <ul className={styles.splitList}>
                                        {solutions.map((s, i) => (
                                            <li key={i}>
                                                <span className={styles.listBulletGood}></span>
                                                {s}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                        </div>
                    </div>
                </section>
            )}

            {/* 4. Core Features (Optional) */}
            {features && features.length > 0 && (
                <section className={`section section-light ${styles.featuresSection}`} ref={featuresReveal.ref}>
                    <div className="container">
                        <div className={styles.sectionHeaderCentered}>
                            <h2 className="section-title">{featuresTitle}</h2>
                            {featuresSubtitle && <p className="section-subtitle">{featuresSubtitle}</p>}
                        </div>
                        <div className={`${styles.featuresGrid} ${featuresReveal.isVisible ? styles.revealed : ''}`}>
                            {features.map((feature, i) => (
                                <div key={i} className={styles.featureCard} style={{ animationDelay: `${i * 0.05}s` }}>
                                    <div className={styles.featureIconContainer}>
                                        {getIcon(feature.icon, 24, 'var(--color-primary)')}
                                    </div>
                                    <h3 className={styles.featureTitle}>{feature.title}</h3>
                                    <p className={styles.featureDesc}>{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 5. How It Works (Optional) */}
            {howItWorks && howItWorks.length > 0 && (
                <section className={`section ${styles.stepsSection}`} ref={stepsReveal.ref}>
                    <div className="container">
                        <div className={styles.sectionHeaderCentered}>
                            <h2 className="section-title">{howItWorksTitle}</h2>
                        </div>
                        <div className={`${styles.stepsGrid} ${stepsReveal.isVisible ? styles.revealed : ''}`}>
                            {howItWorks.map((step, i) => (
                                <div key={i} className={styles.stepCard} style={{ animationDelay: `${i * 0.05}s` }}>
                                    <div className={styles.stepNumber}>{step.step}</div>
                                    <h3 className={styles.stepTitle}>{step.title}</h3>
                                    <p className={styles.stepDesc}>{step.desc}</p>
                                    {i !== howItWorks.length - 1 && <div className={styles.stepConnector} />}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Modules / Chips (Optional) */}
            {chips && chips.length > 0 && (
                <section className={`section section-light ${styles.chipsSection}`}>
                    <div className="container">
                        <div className={styles.sectionHeaderCentered}>
                            <h2 className="section-title">{chipsTitle}</h2>
                        </div>
                        <div className={styles.chipsWrapper}>
                            {chips.map((chip, i) => (
                                <div key={i} className={styles.chip}>
                                    {chip}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 6. FAQs (Optional) */}
            {faqs && faqs.length > 0 && (
                <section className={`section section-light ${styles.faqSection}`}>
                    <div className="container">
                        <div className={styles.sectionHeaderCentered}>
                            <h2 className="section-title">{faqsTitle}</h2>
                        </div>
                        <div className={styles.faqWrapper}>
                            {faqs.map((faq, i) => (
                                <details key={i} className={styles.faqItem}>
                                    <summary className={styles.faqQuestion}>
                                        <h3>{faq.q}</h3>
                                        <IconChevronDown size={18} className={styles.faqChevron} />
                                    </summary>
                                    <div className={styles.faqAnswer}>
                                        <p>{faq.a}</p>
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 7. Related Solutions/Industries (Optional) */}
            {relatedLinks && relatedLinks.length > 0 && (
                <section className={`section ${styles.relatedSection}`}>
                    <div className="container">
                        <div className={styles.sectionHeaderCentered}>
                            <h2 className="section-title">{relatedTitle}</h2>
                        </div>
                        <div className={styles.relatedGrid}>
                            {relatedLinks.map((rel, i) => (
                                <Link key={i} href={rel.href} className={styles.relatedCard}>
                                    <div className={styles.relatedIcon} style={{ background: rel.gradient }}>
                                        {getIcon(rel.icon, 20, '#fff')}
                                    </div>
                                    <div className={styles.relatedContent}>
                                        <h3>{rel.title}</h3>
                                        <p>{rel.desc}</p>
                                    </div>
                                    <IconArrowRight size={20} className={styles.relatedArrow} />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 8. Universal CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.ctaBg}></div>
                <div className={`container ${styles.ctaContainer}`}>
                    <h2 className={styles.ctaTitle}>Ready to modernize your operations?</h2>
                    <p className={styles.ctaSubtitle}>
                        Join the leading enterprises in the Middle East transforming their facilities with FusionEco.
                    </p>
                    <Link href="/book-demo" className={styles.ctaButton}>
                        Book Your Free Demo
                        <IconArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
