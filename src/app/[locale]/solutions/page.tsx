import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { HOME_APPROACH, HOME_CHALLENGES, KEY_POINTS } from '@/data/platform';
import { SOLUTION_GROUPS, SOLUTION_STORIES, PART_META } from '@/data/stories';
import { CORE_CAFM_KEYWORDS } from '@/data/seo-keywords';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import {
    SolutionCard, PageHero, HeroActions, Section, SectionHeading, FeatureCard, PathRows, Outcomes, CtaBand, ProductShot, JsonLd, siteStyles as s,
} from '@/components/site';
import PlatformTabs from '@/components/home/PlatformTabs';
import styles from './solutions.module.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return buildMetadata({
        path: '/solutions',
        locale,
        title: 'Facility Management Software Solutions — CAFM, BMS, Digital Twin | FusionEco',
        description: 'Explore FusionEco solutions: CAFM and preventive maintenance, asset management, IoT energy and smart building management, permit to work, procurement, 3D digital twin, AI agents and construction-to-operations handover.',
        keywords: CORE_CAFM_KEYWORDS,
    });
}

export default async function SolutionsIndexPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'Solutions', path: '/solutions' },
    ];

    const itemList = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'FusionEco solutions',
        itemListElement: SOLUTION_GROUPS.flatMap((g) => g.slugs).map((slug, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: SOLUTION_STORIES[slug].name,
            url: absoluteUrl(`/solutions/${slug}`, locale),
        })),
    };

    return (
        <>
            <JsonLd data={itemList} />

            <PageHero
                locale={locale}
                crumbs={crumbs}
                eyebrow="FusionEco solutions"
                title={<>Facility management software for <em>every part of building operations</em></>}
                lead="Thirteen solutions on one platform — from preventive maintenance and asset management to live BMS readings, a 3D digital twin and construction handover. They share one building record, so you can start with one and add the rest without moving data."
                actions={<HeroActions secondary={{ href: '#catalogue', label: 'Browse solutions' }} />}
                visual={<ProductShot shot="portfolio" priority sizes="(max-width: 959px) 100vw, 620px" />}
                strip={[
                    { label: 'Facility management', value: 'Work, assets & PPM' },
                    { label: 'Facility utilities', value: 'Live BMS readings' },
                    { label: 'Digital twin', value: '3D with live layers' },
                    { label: 'Handover', value: 'C2O readiness score' },
                ]}
            />

            {/* Problem */}
            <Section id="challenges" labelledBy="challenges-title">
                <SectionHeading
                    id="challenges-title"
                    eyebrow="Why it matters"
                    title="The operational problems"
                    accent="these solutions solve"
                    tone="rose"
                />
                <div className={s.grid4} data-anim-stagger="rise">
                    {HOME_CHALLENGES.map((c) => (
                        <FeatureCard key={c.title} icon={c.icon} tone={c.tone} title={c.title} desc={c.desc} topBorder />
                    ))}
                </div>
            </Section>

            {/* Catalogue by platform part */}
            <Section tint="light" id="catalogue" labelledBy="catalogue-title">
                <SectionHeading
                    id="catalogue-title"
                    eyebrow="Solution catalogue"
                    title="Choose the problem."
                    accent="Find the solution."
                    sub="Solutions are grouped by the part of the platform they belong to."
                />
                <div className={styles.groups}>
                    {SOLUTION_GROUPS.map((g) => {
                        const meta = PART_META[g.part];
                        return (
                            <section key={g.part} className={`${styles.group} tone-${meta.tone}`} aria-labelledby={`group-${g.part}`}>
                                <header className={styles.groupHead}>
                                    <span className={s.pill}>{meta.label}</span>
                                    <h3 id={`group-${g.part}`}>{g.title}</h3>
                                    <p>{g.desc}</p>
                                </header>
                                <div className={s.grid3} data-anim-stagger="rise">
                                    {g.slugs.map((slug) => <SolutionCard key={slug} slug={slug} headingLevel="h4" />)}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </Section>

            {/* Real product screens, part by part */}
            <Section id="platform" labelledBy="platform-title">
                <SectionHeading
                    id="platform-title"
                    eyebrow="Platform capabilities"
                    title="Five connected parts,"
                    accent="one building record"
                    sub="Real screens from the running system. Choose a part to see what it does."
                />
                <PlatformTabs />
            </Section>

            {/* How FusionEco addresses the challenges */}
            <Section tint="light" id="approach" labelledBy="approach-title">
                <SectionHeading
                    id="approach-title"
                    eyebrow="The FusionEco approach"
                    title="How the platform addresses"
                    accent="operational challenges"
                />
                <PathRows rows={HOME_APPROACH} />
            </Section>

            {/* Benefits */}
            <Section tint="dark" id="benefits" labelledBy="benefits-title">
                <SectionHeading id="benefits-title" eyebrow="Benefits" title="Why one platform beats" accent="five separate tools" />
                <Outcomes items={KEY_POINTS} />
                <p className={styles.darkNote}>
                    Not sure where to start? <Link href="/industries" className={styles.darkLink}>See solutions by industry</Link>.
                </p>
            </Section>

            <CtaBand title="See the solutions that fit your buildings" sub="Book a personalized demo and see exactly how FusionEco solves your facility management challenges." />
        </>
    );
}
