import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { solutions, getSolutionBySlug, getAllSolutionSlugs } from '@/data/solutions';
import { getSolutionKeywords } from '@/data/seo-keywords';
import { getIcon } from '@/utils/iconMap';
import { IconChevronDown, IconArrowRight } from '@/components/Icons';
import { SolutionSchematic, StepGlyph } from '@/components/visuals/SolutionVisuals';
import SplitWords from '@/components/SplitWords';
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
                <div className={styles.heroBg} aria-hidden="true" />
                <div className={styles.heroGlow} aria-hidden="true" />
                <div className={`container ${styles.heroLayout}`}>
                    <div className={styles.heroContent} data-anim-hero data-hero-intro>
                        <nav className={styles.breadcrumb} aria-label="Breadcrumb" data-pt>
                            <Link href="/">Home</Link>
                            <span className={styles.crumbSep} aria-hidden="true">/</span>
                            <span>Solutions</span>
                            <span className={styles.crumbSep} aria-hidden="true">/</span>
                            <span className={styles.crumbCurrent} aria-current="page">{solution.h1.split('—')[0].trim()}</span>
                        </nav>
                        <div className={styles.heroIcon} style={{ background: solution.gradient }} aria-hidden="true" data-pt>
                            {getIcon(solution.icon, 28, '#fff')}
                        </div>
                        <h1 data-pt>{solution.h1}</h1>
                        <p className={styles.heroDesc} data-pt>{solution.description}</p>
                        <div className={styles.heroCtas} data-pt>
                            <Link href="/book-demo" className="btn btn-accent btn-lg">
                                See It In Action — Book Demo
                            </Link>
                        </div>
                    </div>
                    <div className={styles.heroVisual} data-pt data-hero-visual>
                        <SolutionSchematic solution={solution} />
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="section" id="features">
                <div className="container">
                    <div className="section-head">
                        <h2 className="section-title" data-anim="words"><SplitWords text="Key Features" /></h2>
                        <p className="section-subtitle">Everything you need for {solution.h1.split('—')[0].trim().toLowerCase()}.</p>
                    </div>
                    <div className={`bento ${styles.featuresGrid}`} data-anim-stagger="tilt">
                        {solution.features.map((feature, i) => (
                            <div key={i} className={`ui-card ${styles.featureCard}`}>
                                <span className="icon-tile" aria-hidden="true">{getIcon(feature.icon, 22, 'var(--color-primary)')}</span>
                                <h3>{feature.title}</h3>
                                <p>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section section-light" id="how-it-works">
                <div className="container split-layout">
                    <div className="split-aside">
                        <div className="section-head">
                            <h2 className="section-title" data-anim="words"><SplitWords text="How It Works" /></h2>
                            <p className="section-subtitle">Get started with FusionEco in four simple steps.</p>
                        </div>
                    </div>
                    <div className={`split-main ${styles.steps}`} data-anim-stagger="rise">
                        {solution.howItWorks.map((step, i) => (
                            <div key={i} className={styles.step}>
                                <div className={styles.stepMarker}>
                                    <StepGlyph title={step.title} />
                                    <div className={styles.stepNumber}>{step.step}</div>
                                </div>
                                <div className={styles.stepBody}>
                                    <h3>{step.title}</h3>
                                    <p>{step.desc}</p>
                                </div>
                                {i < solution.howItWorks.length - 1 && <div className={styles.stepConnector} aria-hidden="true" data-anim="draw" data-anim-delay="0.3" />}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section" id="faq">
                <div className="container split-layout">
                    <div className="split-aside">
                        <div className="section-head">
                            <h2 className="section-title" data-anim="words"><SplitWords text="Frequently Asked Questions" /></h2>
                        </div>
                    </div>
                    <div className={`split-main ${styles.faqList}`} data-anim-stagger="list">
                        {solution.faqs.map((faq, i) => (
                            <details key={i} className={styles.faqItem}>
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
            </section>

            {/* Related Solutions */}
            <section className="section section-light" id="related">
                <div className="container">
                    <div className="section-head">
                        <h2 className="section-title" data-anim="words"><SplitWords text="Related Solutions" /></h2>
                    </div>
                    <div className={styles.relatedGrid} data-anim-stagger="slide">
                        {relatedSolutionData.map((rel) => rel && (
                            <Link key={rel.slug} href={`/solutions/${rel.slug}`} className={`ui-card ${styles.relatedCard}`}>
                                <span className={styles.relatedIcon} style={{ background: rel.gradient }} aria-hidden="true">{getIcon(rel.icon, 20, '#fff')}</span>
                                <div className={styles.relatedBody}>
                                    <h3>{rel.h1.split('—')[0].trim()}</h3>
                                    <p>{rel.description.substring(0, 100)}...</p>
                                </div>
                                <span className={styles.relatedArrow} aria-hidden="true"><IconArrowRight size={18} /></span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.solutionCta}>
                <div className="container">
                    <div className="cta-band" data-anim="panel">
                        <div className={styles.ctaGlow} aria-hidden="true" data-parallax-x />
                        <div className="cta-band__copy">
                            <h2 data-anim="words"><SplitWords text="Ready to Get Started?" /></h2>
                            <p>
                                Book a 30-minute demo and see how FusionEco transforms your facility operations.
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
