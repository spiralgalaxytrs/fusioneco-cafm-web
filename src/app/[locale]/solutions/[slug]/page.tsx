import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { solutions, getSolutionBySlug, getAllSolutionSlugs } from '@/data/solutions';
import { getSolutionKeywords } from '@/data/seo-keywords';
import { getIcon } from '@/utils/iconMap';
import { IconChevronDown } from '@/components/Icons';
import styles from './page.module.css';

export function generateStaticParams() {
    const slugs = getAllSolutionSlugs();
    return slugs.flatMap((slug) => [
        { locale: 'en', slug },
        { locale: 'ar', slug },
    ]);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const solution = getSolutionBySlug(slug);
    if (!solution) return {};

    return {
        title: solution.metaTitle,
        description: solution.metaDescription,
        keywords: getSolutionKeywords(slug),
        openGraph: {
            title: solution.metaTitle,
            description: solution.metaDescription,
        },
    };
}

type Props = {
    params: Promise<{ locale: string; slug: string }>;
};

export default async function SolutionPage({ params }: Props) {
    const { locale, slug } = await params;
    setRequestLocale(locale);

    const solution = getSolutionBySlug(slug);
    if (!solution) notFound();

    const relatedSolutionData = solution.relatedSolutions
        .map((s) => solutions.find((sol) => sol.slug === s))
        .filter(Boolean);

    // FAQPage Schema
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: solution.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
            },
        })),
    };

    // BreadcrumbList Schema
    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fusionaitechnologies.com' },
            { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://fusionaitechnologies.com/solutions' },
            { '@type': 'ListItem', position: 3, name: solution.h1, item: `https://fusionaitechnologies.com/solutions/${solution.slug}` },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            {/* Hero */}
            <section className={styles.solutionHero}>
                <div className={styles.heroBg} />
                <div className={`container ${styles.heroContent}`}>
                    <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                        <Link href="/">Home</Link>
                        <span>/</span>
                        <span>Solutions</span>
                        <span>/</span>
                        <span>{solution.h1.split('—')[0].trim()}</span>
                    </nav>
                    <div className={styles.heroIcon} style={{ background: solution.gradient }}>
                        {getIcon(solution.icon, 28, '#fff')}
                    </div>
                    <h1>{solution.h1}</h1>
                    <p className={styles.heroDesc}>{solution.description}</p>
                    <div className={styles.heroCtas}>
                        <Link href="/book-demo" className="btn btn-accent btn-lg">
                            See It In Action — Book Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="section" id="features">
                <div className="container">
                    <h2 className="section-title">Key Features</h2>
                    <p className="section-subtitle">Everything you need for {solution.h1.split('—')[0].trim().toLowerCase()}.</p>
                    <div className={styles.featuresGrid}>
                        {solution.features.map((feature, i) => (
                            <div key={i} className={styles.featureCard}>
                                <span className={styles.featureIcon}>{getIcon(feature.icon, 22, 'var(--color-primary)')}</span>
                                <h3>{feature.title}</h3>
                                <p>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section section-light" id="how-it-works">
                <div className="container">
                    <h2 className="section-title">How It Works</h2>
                    <p className="section-subtitle">Get started with FusionEco in four simple steps.</p>
                    <div className={styles.stepsGrid}>
                        {solution.howItWorks.map((step, i) => (
                            <div key={i} className={styles.stepCard}>
                                <div className={styles.stepNumber}>{step.step}</div>
                                <h3>{step.title}</h3>
                                <p>{step.desc}</p>
                                {i < solution.howItWorks.length - 1 && <div className={styles.stepConnector} />}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section" id="faq">
                <div className="container">
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <div className={styles.faqGrid}>
                        {solution.faqs.map((faq, i) => (
                            <details key={i} className={styles.faqItem}>
                                <summary className={styles.faqQuestion}>
                                    <h3>{faq.q}</h3>
                                    <IconChevronDown className={styles.faqChevron} />
                                </summary>
                                <div className={styles.faqAnswer}>
                                    <p>{faq.a}</p>
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Related Solutions */}
            <section className="section section-light" id="related">
                <div className="container">
                    <h2 className="section-title">Related Solutions</h2>
                    <div className={styles.relatedGrid}>
                        {relatedSolutionData.map((rel) => rel && (
                            <Link key={rel.slug} href={`/solutions/${rel.slug}`} className={styles.relatedCard}>
                                <span className={styles.relatedIcon} style={{ background: rel.gradient }}>{getIcon(rel.icon, 20, '#fff')}</span>
                                <div>
                                    <h3>{rel.h1.split('—')[0].trim()}</h3>
                                    <p>{rel.description.substring(0, 100)}...</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.solutionCta}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ color: '#fff', marginBottom: '1rem' }}>Ready to Get Started?</h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', maxWidth: 500, marginInline: 'auto' }}>
                        Book a 30-minute demo and see how FusionEco transforms your facility operations.
                    </p>
                    <Link href="/book-demo" className="btn btn-accent btn-lg">Book Your Free Demo</Link>
                </div>
            </section>
        </>
    );
}
