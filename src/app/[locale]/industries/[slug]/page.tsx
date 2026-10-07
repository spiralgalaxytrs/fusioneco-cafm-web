import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getIndustryBySlug, getAllIndustrySlugs } from '@/data/industries';
import { getIndustryKeywords } from '@/data/seo-keywords';
import { getIcon } from '@/utils/iconMap';
import { IconX, IconCheckCircle } from '@/components/Icons';
import { IndustryScene, StatGauge, TransformDiagram, ModuleIcon } from '@/components/visuals/IndustryVisuals';
import SplitWords from '@/components/SplitWords';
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
                <div className={styles.heroBg} aria-hidden="true" />
                <div className={styles.heroGlow} aria-hidden="true" />
                <div className={`container ${styles.heroLayout}`}>
                    <div className={styles.heroContent} data-anim-hero data-hero-intro>
                        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                            <Link href="/">Home</Link><span className={styles.crumbSep} aria-hidden="true">/</span>
                            <span>Industries</span><span className={styles.crumbSep} aria-hidden="true">/</span>
                            <span className={styles.crumbCurrent} aria-current="page">{industry.h1.split(' in ')[0].replace('CAFM Software for ', '')}</span>
                        </nav>
                        <span className={styles.heroIcon} aria-hidden="true">{getIcon(industry.icon, 28, '#fff')}</span>
                        <h1>{industry.h1}</h1>
                        <p className={styles.heroDesc}>{industry.description}</p>
                        <div className={styles.heroCtas}>
                            <Link href="/book-demo" className="btn btn-accent btn-lg">
                                Get a Demo for {industry.h1.split(' in ')[0].replace('CAFM Software for ', '')}
                            </Link>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <IndustryScene industry={industry} />
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className={styles.statsSection} data-play-on-view>
                <div className="container">
                    <div className={styles.statsStrip} data-anim-stagger="pop">
                        {industry.stats.map((stat, i) => (
                            <div key={i} className={styles.statCell}>
                                <StatGauge value={stat.value} />
                                <div className={styles.statValue} data-count>{stat.value}</div>
                                <div className={styles.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pain Points & Solutions */}
            <section className="section">
                <div className="container">
                    <div className="section-head">
                        <h2 className="section-title" data-anim="words"><SplitWords text="Challenges We Solve" /></h2>
                    </div>
                    <div className={styles.diagram} data-anim="scale" data-play-on-view>
                        <TransformDiagram />
                    </div>
                    <div className={styles.comparisonGrid} data-anim-stagger="alt">
                        <div className={styles.painCol}>
                            <h3 className={styles.colTitle}><span className={styles.colIcon} aria-hidden="true"><IconX size={14} color="#ef4444" /></span> Industry Pain Points</h3>
                            <ul className={styles.rowList}>
                                {industry.painPoints.map((p, i) => (
                                    <li key={i} className={styles.painItem}>
                                        <span className={styles.xMark} aria-hidden="true">✕</span>{p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.solutionCol}>
                            <h3 className={styles.colTitle}><span className={styles.colIcon} aria-hidden="true"><IconCheckCircle size={14} color="#10b981" /></span> How FusionEco Solves It</h3>
                            <ul className={styles.rowList}>
                                {industry.solutions.map((s, i) => (
                                    <li key={i} className={styles.solutionItem}>
                                        <span className={styles.checkMark} aria-hidden="true">✓</span>{s}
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
                    <div className="section-head">
                        <h2 className="section-title" data-anim="words"><SplitWords text={`Modules for ${industry.h1.split(' in ')[0].replace('CAFM Software for ', '')}`} /></h2>
                    </div>
                    <div className={styles.modulesGrid} data-anim-stagger="pop">
                        {industry.modules.map((mod, i) => (
                            <div key={i} className={`ui-card ${styles.moduleTile}`}>
                                <ModuleIcon name={mod} />
                                <span className={styles.moduleName}>{mod}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.industryCta}>
                <div className="container">
                    <div className="cta-band" data-anim="panel">
                        <div className={styles.ctaGlow} aria-hidden="true" data-parallax-x />
                        <div className="cta-band__copy">
                            <h2>
                                Ready to Transform Your {industry.h1.split(' in ')[0].replace('CAFM Software for ', '')} Operations?
                            </h2>
                            <p>
                                Book a personalized demo and see FusionEco in action for your industry.
                            </p>
                        </div>
                        <div className="cta-band__actions">
                            <Link href="/book-demo" className="btn btn-accent btn-lg">Book Your Free Demo</Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
