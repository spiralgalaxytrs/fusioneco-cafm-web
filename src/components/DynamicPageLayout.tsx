'use client';

import React from 'react';
import { Link } from '@/i18n/routing';
import { getIcon } from '@/utils/iconMap';
import {
    IconChevronDown, IconAlertCircle, IconCheckCircle, IconArrowRight
} from '@/components/Icons';
import SplitWords from '@/components/SplitWords';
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

    return (
        <div className={styles.main}>
            {/* 1. Hero Section */}
            <section className={styles.heroSection}>
                <div className={styles.heroBg} aria-hidden="true" />
                <div className={styles.heroGlow} style={{ background: gradient }} aria-hidden="true" data-parallax="0.2" />
                <div className={styles.heroGlowTeal} aria-hidden="true" />

                <div className={`container ${styles.heroContent}`} data-anim-hero data-hero-intro>
                    <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                        {breadcrumbs.map((crumb, idx) => (
                            <React.Fragment key={idx}>
                                {crumb.href
                                    ? <Link href={crumb.href} aria-current={idx === breadcrumbs.length - 1 ? 'page' : undefined}>{crumb.label}</Link>
                                    : <span className={idx === breadcrumbs.length - 1 ? styles.breadcrumbCurrent : undefined} aria-current={idx === breadcrumbs.length - 1 ? 'page' : undefined}>{crumb.label}</span>}
                                {idx < breadcrumbs.length - 1 && <span className={styles.breadcrumbDivider} aria-hidden="true">/</span>}
                            </React.Fragment>
                        ))}
                    </nav>

                    <div className={styles.heroIconWrapper} style={{ background: gradient }} aria-hidden="true">
                        {getIcon(icon, 32, '#fff')}
                    </div>

                    <h1 className={styles.heroTitle}>{title}</h1>
                    <p className={styles.heroDesc}>{description}</p>

                    <div className={styles.heroActions}>
                        <Link href="/book-demo" className="btn btn-accent btn-lg">
                            Book a Live Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. Stats / ROI Bar (Optional) */}
            {stats && stats.length > 0 && (
                <section className={styles.statsSection}>
                    <div className="container">
                        <div className={styles.statsGrid} data-anim-stagger="pop">
                            {stats.map((stat, i) => (
                                <div key={i} className={styles.statCard}>
                                    <h3 className={styles.statValue} data-count>{stat.value}</h3>
                                    <p className={styles.statLabel}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 3. The Problem vs The Solution (Optional) */}
            {(problems || solutions) && (
                <section className={`section ${styles.splitSection}`}>
                    <div className="container">
                        <div className={styles.splitGrid} data-anim-stagger="alt">

                            {/* Problems Side */}
                            {problems && problems.length > 0 && (
                                <div className={styles.problemSide}>
                                    <div className={styles.splitHeader}>
                                        <div className={styles.splitIconBad} aria-hidden="true"><IconAlertCircle size={22} /></div>
                                        <h2>{problemTitle}</h2>
                                    </div>
                                    <ul className={styles.splitList}>
                                        {problems.map((p, i) => (
                                            <li key={i}>
                                                <span className={styles.listBulletBad} aria-hidden="true"></span>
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
                                        <div className={styles.splitIconGood} aria-hidden="true"><IconCheckCircle size={22} /></div>
                                        <h2>{solutionTitle}</h2>
                                    </div>
                                    <ul className={styles.splitList}>
                                        {solutions.map((s, i) => (
                                            <li key={i}>
                                                <span className={styles.listBulletGood} aria-hidden="true"></span>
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
                <section className="section section-light">
                    <div className="container">
                        <div className="section-head">
                            <h2 className="section-title" data-anim="words"><SplitWords text={featuresTitle} /></h2>
                            {featuresSubtitle && <p className="section-subtitle" data-anim="fade-up">{featuresSubtitle}</p>}
                        </div>
                        <div className={features.length >= 5 ? 'bento' : styles.cardGrid} data-anim-stagger="tilt">
                            {features.map((feature, i) => (
                                <div key={i} className={`ui-card ${styles.featureCard}`}>
                                    <div className="icon-tile" aria-hidden="true">
                                        {getIcon(feature.icon, 22, 'var(--color-primary)')}
                                    </div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 5. How It Works (Optional) */}
            {howItWorks && howItWorks.length > 0 && (
                <section className="section">
                    <div className="container">
                        <div className="split-layout">
                            <div className="split-aside">
                                <div className="section-head">
                                    <h2 className="section-title" data-anim="words"><SplitWords text={howItWorksTitle} /></h2>
                                </div>
                            </div>
                            <ol className={`split-main ${styles.stepsList}`} data-anim-stagger="rise">
                                {howItWorks.map((step, i) => (
                                    <li key={i} className={styles.stepRow}>
                                        <div className={styles.stepNumber}>{step.step}</div>
                                        <div className={styles.stepBody}>
                                            <h3 className={styles.stepTitle}>{step.title}</h3>
                                            <p className={styles.stepDesc}>{step.desc}</p>
                                        </div>
                                        {i !== howItWorks.length - 1 && <div className={styles.stepConnector} aria-hidden="true" data-anim="draw" data-anim-delay="0.3" />}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </section>
            )}

            {/* Modules / Chips (Optional) */}
            {chips && chips.length > 0 && (
                <section className="section section-light">
                    <div className="container">
                        <div className="section-head">
                            <h2 className="section-title" data-anim="fade-up">{chipsTitle}</h2>
                        </div>
                        <div className={styles.chipsWrapper} data-anim-stagger="pop">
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
                <section className="section section-light">
                    <div className="container">
                        <div className="split-layout">
                            <div className="split-aside">
                                <div className="section-head">
                                    <h2 className="section-title" data-anim="words"><SplitWords text={faqsTitle} /></h2>
                                </div>
                            </div>
                            <div className={`split-main ${styles.faqWrapper}`} data-anim-stagger="list">
                                {faqs.map((faq, i) => (
                                    <details key={i} name="faq" className={styles.faqItem}>
                                        <summary className={styles.faqQuestion}>
                                            <h3>{faq.q}</h3>
                                            <span className={styles.faqChevron} aria-hidden="true"><IconChevronDown size={14} /></span>
                                        </summary>
                                        <div className={styles.faqAnswer}>
                                            <p>{faq.a}</p>
                                        </div>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 7. Related Solutions/Industries (Optional) */}
            {relatedLinks && relatedLinks.length > 0 && (
                <section className="section">
                    <div className="container">
                        <div className="section-head">
                            <h2 className="section-title" data-anim="words"><SplitWords text={relatedTitle} /></h2>
                        </div>
                        <div className={styles.cardGrid} data-anim-stagger="pop">
                            {relatedLinks.map((rel, i) => (
                                <Link key={i} href={rel.href} className={`ui-card ${styles.relatedCard}`}>
                                    <div className={`icon-tile ${styles.relatedIcon}`} style={{ background: rel.gradient }} aria-hidden="true">
                                        {getIcon(rel.icon, 20, '#fff')}
                                    </div>
                                    <h3>{rel.title}</h3>
                                    <p>{rel.desc}</p>
                                    <span className={styles.relatedArrow} aria-hidden="true"><IconArrowRight size={16} /></span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 8. Universal CTA */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <div className="cta-band" data-anim="panel">
                        <div className={styles.ctaBg} aria-hidden="true" data-parallax-x></div>
                        <div className="cta-band__copy">
                            <h2 data-anim="words"><SplitWords text="Ready to modernize your operations?" /></h2>
                            <p>
                                Join the leading enterprises in the Middle East transforming their facilities with FusionEco.
                            </p>
                        </div>
                        <div className="cta-band__actions">
                            <Link href="/book-demo" className="btn btn-accent btn-lg">
                                Book Your Free Demo
                                <span className={styles.ctaArrow} aria-hidden="true"><IconArrowRight size={18} /></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
