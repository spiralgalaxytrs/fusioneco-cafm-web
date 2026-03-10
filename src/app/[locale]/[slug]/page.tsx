import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getLocationBySlug, getAllLocationSlugs } from '@/data/locations';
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
                <div className={styles.heroBg} />
                <div className={`container ${styles.heroContent}`}>
                    <span className={styles.flag}>{location.flag}</span>
                    <h1>{location.h1}</h1>
                    <p className={styles.heroDesc}>{location.description}</p>
                    <Link href="/book-demo" className="btn btn-accent btn-lg">Book a Demo</Link>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="section-title">Why FusionEco in {location.h1.split('—')[0].trim()}</h2>
                    <div className={styles.highlightsGrid}>
                        {location.highlights.map((h, i) => (
                            <div key={i} className={styles.highlightCard}>
                                <span className={styles.highlightCheck}>✓</span>
                                <span>{h}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.locationCta}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ color: '#fff', marginBottom: '1rem' }}>Ready to Get Started in {location.h1.split('—')[0].trim()}?</h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', maxWidth: 500, marginInline: 'auto' }}>
                        Book a personalized demo and see how FusionEco serves your regional needs.
                    </p>
                    <Link href="/book-demo" className="btn btn-accent btn-lg">Book Your Free Demo</Link>
                </div>
            </section>
        </>
    );
}
