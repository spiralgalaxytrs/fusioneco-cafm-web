import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getLocationBySlug, getAllLocationSlugs } from '@/data/locations';
import SplitWords from '@/components/SplitWords';
import styles from './page.module.css';

export function generateStaticParams() {
    return getAllLocationSlugs().flatMap((slug) => [
        { locale: 'en', slug },
        { locale: 'ar', slug },
    ]);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const location = getLocationBySlug(slug);
    if (!location) return {};
    return {
        title: location.metaTitle,
        description: location.metaDescription,
        other: { 'geo.region': location.geoRegion },
    };
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export default async function LocationPage({ params }: Props) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    const location = getLocationBySlug(slug);
    if (!location) notFound();

    const localBusinessSchema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'FusionEco',
        url: `https://fusionaitechnologies.com/${location.slug}`,
        description: location.description,
        areaServed: location.geoRegion,
        availableLanguage: ['English', 'Arabic'],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

            <section className={styles.locationHero}>
                <div className={styles.heroBg} aria-hidden="true" />
                <div className={styles.heroGlow} aria-hidden="true" />
                <div className={`container ${styles.heroContent}`} data-anim-hero data-hero-intro>
                    <span className={styles.flag}>{location.flag}</span>
                    <h1>{location.h1}</h1>
                    <p className={styles.heroDesc}>{location.description}</p>
                    <Link href="/book-demo" className="btn btn-accent btn-lg">Book a Demo</Link>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="split-layout">
                        <div className="split-aside">
                            <div className="section-head">
                                <h2 className="section-title" data-anim="words"><SplitWords text={`Why FusionEco in ${location.h1.split('—')[0].trim()}`} /></h2>
                            </div>
                        </div>
                        <div className="split-main">
                            <div className={styles.highlightsGrid} data-anim-stagger="list">
                                {location.highlights.map((h, i) => (
                                    <div key={i} className={styles.highlightCard}>
                                        <span className={styles.highlightCheck} aria-hidden="true">✓</span>
                                        <span className={styles.highlightText}>{h}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={`section-light ${styles.locationCta}`}>
                <div className="container">
                    <div className="cta-band" data-anim="panel">
                        <div className={styles.ctaGlow} aria-hidden="true" data-parallax-x />
                        <div className="cta-band__copy">
                            <h2 data-anim="words"><SplitWords text={`Ready to Get Started in ${location.h1.split('—')[0].trim()}?`} /></h2>
                            <p>
                                Book a personalized demo and see how FusionEco serves your regional needs.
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
