import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getLocationBySlug, getAllLocationSlugs } from '@/data/locations';
import { industries } from '@/data/industries';
import { absoluteUrl, buildMetadata, SITE_URL } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import {
    SolutionCard, IndustryCard, PageHero, HeroActions, Section, SectionHeading, Checklist, CtaBand, JsonLd, ProductShot, siteStyles as s,
} from '@/components/site';

/** Unknown slugs get a real 404 status instead of a streamed not-found page. */
export const dynamicParams = false;

/** Display names for the location pages (the h1s are SEO phrases, not names). */
const REGION_NAMES: Record<string, Record<string, string>> = {
    en: { uae: 'the UAE', 'saudi-arabia': 'Saudi Arabia', qatar: 'Qatar', 'gcc-middle-east': 'the GCC & Middle East' },
    ar: { uae: 'الإمارات', 'saudi-arabia': 'السعودية', qatar: 'قطر', 'gcc-middle-east': 'الخليج والشرق الأوسط' },
};

export function generateStaticParams() {
    return getAllLocationSlugs().flatMap((slug) => [
        { locale: 'en', slug },
        { locale: 'ar', slug },
    ]);
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale, slug } = await params;
    const L = localizer(locale);
    const raw = getLocationBySlug(slug);
    if (!raw) return {};
    const location = L(raw);
    return {
        ...buildMetadata({ path: `/${slug}`, locale, title: location.metaTitle, description: location.metaDescription }),
        other: { 'geo.region': location.geoRegion },
    };
}

export default async function LocationPage({ params }: Props) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    const L = localizer(locale);
    const raw = getLocationBySlug(slug);
    if (!raw) notFound();
    const location = L(raw);
    const region = (REGION_NAMES[locale] ?? REGION_NAMES.en)[location.slug] ?? location.slug;

    // Service area page for the software publisher (not a physical LocalBusiness listing).
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: L('FusionEco CAFM platform — {region}', { region: region }),
        serviceType: L('Computer-aided facility management (CAFM) software'),
        url: absoluteUrl(`/${location.slug}`, locale),
        description: location.description,
        areaServed: location.geoRegion,
        availableLanguage: ['English', 'Arabic'],
        provider: { '@id': `${SITE_URL}/#organization` },
    };

    const featured = ['cafm-software', 'preventive-maintenance', 'iot-energy-management', 'asset-management', 'digital-twin', 'construction-to-operations'];

    return (
        <>
            <JsonLd data={serviceSchema} />

            <PageHero
                locale={locale}
                crumbs={[{ name: L('Home'), path: '/' }, { name: region.replace(/^the /, ''), path: `/${location.slug}` }]}
                eyebrow={L('FusionEco in {region}', { region: region })}
                title={location.h1}
                lead={location.description}
                chips={location.highlights.slice(0, 3)}
                actions={<HeroActions primary={{ href: '/book-demo', label: L('Book a Demo') }} secondary={{ href: '/solutions', label: L('Explore solutions') }} />}
                visual={<ProductShot shot="portfolio" priority sizes="(max-width: 959px) 100vw, 620px" />}
            />

            <Section id="why-local" labelledBy="why-title">
                <div className={s.split}>
                    <div className={s.stack}>
                        <span className={s.pill} data-anim="fade-in">{L('Why FusionEco in {region}', { region })}</span>
                        <h2 id="why-title" data-anim="fade-up">{L('Built for facility teams in {region}', { region })}</h2>
                        <Checklist items={location.highlights} tone="teal" />
                    </div>
                    <div data-anim="slide-end">
                        <ProductShot shot="workOrders" caption parallax />
                    </div>
                </div>
            </Section>

            <Section tint="light" id="solutions" labelledBy="solutions-title">
                <SectionHeading id="solutions-title" eyebrow={L('Solutions')} title={L('Facility management software for {region}', { region: region })} />
                <div className={s.grid3} data-anim-stagger="rise">
                    {featured.map((sl) => <SolutionCard key={sl} slug={sl} />)}
                </div>
            </Section>

            <Section id="industries" labelledBy="industries-title">
                <SectionHeading id="industries-title" eyebrow={L('Industries')} title={L('Industries we serve in {region}', { region: region })} />
                <div className={s.grid3} data-anim-stagger="rise">
                    {industries.map((ind) => <IndustryCard key={ind.slug} slug={ind.slug} />)}
                </div>
            </Section>

            <CtaBand title={L('Ready to get started in {region}?', { region: region })} sub={L('Book a personalized demo and see how FusionEco serves your regional needs.')} />
        </>
    );
}
