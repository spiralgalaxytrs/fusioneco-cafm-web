import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getIndustryBySlug, getAllIndustrySlugs } from '@/data/industries';
import { getIndustryKeywords } from '@/data/seo-keywords';
import { getIcon } from '@/utils/iconMap';
import { IconX, IconCheckCircle } from '@/components/Icons';
import styles from './page.module.css';

export function generateStaticParams() {
    return getAllIndustrySlugs().flatMap((slug) => [
        { locale: 'en', slug },
        { locale: 'ar', slug },
    ]);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const industry = getIndustryBySlug(slug);
    if (!industry) return {};
    return { title: industry.metaTitle, description: industry.metaDescription, keywords: getIndustryKeywords(slug) };
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export default async function IndustryPage({ params }: Props) {
    const { locale, slug } = await params;
    setRequestLocale(locale);

    const industry = getIndustryBySlug(slug);
    if (!industry) notFound();

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fusionaitechnologies.com' },
            { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://fusionaitechnologies.com/industries' },
            { '@type': 'ListItem', position: 3, name: industry.h1, item: `https://fusionaitechnologies.com/industries/${industry.slug}` },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            {/* Hero */}
            <section className={styles.industryHero}>
                <div className={styles.heroBg} />
                <div className={`container ${styles.heroContent}`}>
                    <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                        <Link href="/">Home</Link><span>/</span>
                        <span>Industries</span><span>/</span>
                        <span>{industry.h1.split(' in ')[0].replace('CAFM Software for ', '')}</span>
                    </nav>
                    <span className={styles.heroIcon}>{getIcon(industry.icon, 48, '#fff')}</span>
                    <h1>{industry.h1}</h1>
                    <p className={styles.heroDesc}>{industry.description}</p>
                    <Link href="/book-demo" className="btn btn-accent btn-lg">
                        Get a Demo for {industry.h1.split(' in ')[0].replace('CAFM Software for ', '')}
                    </Link>
                </div>
            </section>

            {/* Stats */}
            <section className={styles.statsSection}>
                <div className="container">
                    <div className={styles.statsGrid}>
                        {industry.stats.map((stat, i) => (
                            <div key={i} className={styles.statCard}>
                                <div className={styles.statValue}>{stat.value}</div>
                                <div className={styles.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pain Points & Solutions */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title">Challenges We Solve</h2>
                    <div className={styles.comparisonGrid}>
                        <div className={styles.painCol}>
                            <h3 className={styles.colTitle}><IconX size={14} color="#ef4444" /> Industry Pain Points</h3>
                            <ul>
                                {industry.painPoints.map((p, i) => (
                                    <li key={i} className={styles.painItem}>
                                        <span className={styles.xMark}>✕</span>{p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.solutionCol}>
                            <h3 className={styles.colTitle}><IconCheckCircle size={14} color="#10b981" /> How FusionEco Solves It</h3>
                            <ul>
                                {industry.solutions.map((s, i) => (
                                    <li key={i} className={styles.solutionItem}>
                                        <span className={styles.checkMark}>✓</span>{s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modules */}
            <section className="section section-light">
                <div className="container">
                    <h2 className="section-title">Modules for {industry.h1.split(' in ')[0].replace('CAFM Software for ', '')}</h2>
                    <div className={styles.modulesGrid}>
                        {industry.modules.map((mod, i) => (
                            <div key={i} className={styles.moduleChip}>
                                {mod}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.industryCta}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ color: '#fff', marginBottom: '1rem' }}>
                        Ready to Transform Your {industry.h1.split(' in ')[0].replace('CAFM Software for ', '')} Operations?
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', maxWidth: 500, marginInline: 'auto' }}>
                        Book a personalized demo and see FusionEco in action for your industry.
                    </p>
                    <Link href="/book-demo" className="btn btn-accent btn-lg">Book Your Free Demo</Link>
                </div>
            </section>
        </>
    );
}
