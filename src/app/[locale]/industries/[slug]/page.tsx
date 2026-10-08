import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { industries, getIndustryBySlug, getAllIndustrySlugs } from '@/data/industries';
import { getIndustryKeywords } from '@/data/seo-keywords';
import { KEY_POINTS, SHOTS, type Tone } from '@/data/platform';
import { INDUSTRY_STORIES, SOLUTION_STORIES, MODULE_LINKS } from '@/data/stories';
import { ENERGY_STEPS, INDUSTRY_ENERGY } from '@/data/energy';
import Pictogram, { INDUSTRY_PICTOGRAM } from '@/components/Pictogram';
import { buildMetadata } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import {
    SolutionCard, PageHero, HeroActions, Section, SectionHeading, FeatureCard, ProductShot, FlowChain, Checklist,
    InPractice, CtaBand, StepChain, siteStyles as s,
} from '@/components/site';
import { IconArrowRight } from '@/components/Icons';
import styles from './page.module.css';

const PAIR_TONES: Tone[] = ['teal', 'sky', 'indigo', 'amber'];

/** Unknown slugs get a real 404 status instead of a streamed not-found page. */
export const dynamicParams = false;

export function generateStaticParams() {
    return getAllIndustrySlugs().flatMap((slug) => [
        { locale: 'en', slug },
        { locale: 'ar', slug },
    ]);
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale, slug } = await params;
    const L = localizer(locale);
    const raw = getIndustryBySlug(slug);
    if (!raw) return {};
    const industry = L(raw);
    const st = INDUSTRY_STORIES[slug];
    return buildMetadata({
        path: `/industries/${slug}`,
        locale,
        title: industry.metaTitle,
        description: industry.metaDescription,
        keywords: getIndustryKeywords(slug),
        image: { url: SHOTS[st.shot].src, width: 1600, height: 900, alt: L(SHOTS[st.shot].alt) },
    });
}

export default async function IndustryPage({ params }: Props) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    const L = localizer(locale);

    const raw = getIndustryBySlug(slug);
    if (!raw) notFound();
    const industry = L(raw);
    const st = L(INDUSTRY_STORIES[slug]);

    // Relevant solutions: the pair links first, then module links (English keys), de-duplicated.
    const solutionSlugs = Array.from(new Set([
        ...st.pairLinks,
        ...raw.modules.map((m) => MODULE_LINKS[m]?.replace('/solutions/', '')).filter(Boolean) as string[],
    ]));
    const others = industries.filter((i) => i.slug !== slug);
    const visualShot = SOLUTION_STORIES[st.pairLinks[1] ?? st.pairLinks[0]].shots[0];

    const crumbs = [
        { name: L('Home'), path: '/' },
        { name: L('Industries'), path: '/industries' },
        { name: st.name, path: `/industries/${slug}` },
    ];

    return (
        <>
            {/* 1–2 — Breadcrumb + hero (with the industry's reported figures in the strip) */}
            <PageHero
                locale={locale}
                crumbs={crumbs}
                eyebrow={L('{name} · FusionEco solutions', { name: st.name })}
                title={industry.h1}
                lead={industry.description}
                chips={industry.modules}
                actions={<HeroActions primary={{ href: '/book-demo', label: L('Book a Demo') }} secondary={{ href: '#challenges', label: L('Explore {name}', { name: st.name }) }} />}
                visual={<ProductShot shot={st.shot} priority sizes="(max-width: 959px) 100vw, 620px" caption />}
                strip={industry.stats.map((x) => ({ label: x.label, value: x.value }))}
            />

            {/* 3 — Industry problem */}
            <Section id="problem" labelledBy="problem-title">
                <div className={s.split}>
                    <div className={s.stack}>
                        <span className={`${s.pill} tone-rose`} data-anim="fade-in">{L('The challenge')}</span>
                        <h2 id="problem-title" data-anim="fade-up">{L('What {name} teams are up against', { name: st.name })}</h2>
                        <p data-anim="fade-up">{L(INDUSTRY_ENERGY[slug])}</p>
                    </div>
                    <ul className={styles.problems} data-anim-stagger="pop">
                        {industry.painPoints.map((pain) => (
                            <li key={pain}>
                                <Pictogram name="warning" size={24} />
                                <span>{pain}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Section>

            {/* 4 — How FusionEco addresses each challenge */}
            <Section tint="light" id="challenges" labelledBy="challenges-title">
                <SectionHeading
                    id="challenges-title"
                    eyebrow={L('{name} operations priorities', { name: st.name })}
                    title={L('Operational outcomes first.')}
                    accent={L('Technology where it adds value.')}
                    sub={L('The challenges facing {name} teams — and how FusionEco answers each one.', { name: st.name })}
                />
                <ol className={styles.pairs} data-anim-stagger="rise">
                    {industry.painPoints.map((pain, i) => {
                        const link = st.pairLinks[i];
                        const linkName = SOLUTION_STORIES[link] && L(SOLUTION_STORIES[link].name);
                        const tone = PAIR_TONES[i % PAIR_TONES.length];
                        return (
                            <li key={pain} className={`${styles.pairCard} tone-${tone}`}>
                                <div className={styles.pairProblem}>
                                    <span className={styles.pairLabel}>{L('Challenge {n}', { n: String(i + 1).padStart(2, '0') })}</span>
                                    <h3>{pain}</h3>
                                </div>
                                <div className={styles.pairSolution}>
                                    <span className={styles.pairLabel}>{L('How FusionEco solves it')}</span>
                                    <p>{industry.solutions[i]}</p>
                                    {linkName && (
                                        <Link href={`/solutions/${link}`} className={styles.pairLink}>
                                            {L('Related solution: {name}', { name: linkName })} <IconArrowRight size={14} />
                                        </Link>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </Section>

            {/* 5 — Relevant capabilities */}
            <Section id="capabilities" labelledBy="capabilities-title">
                <SectionHeading
                    id="capabilities-title"
                    eyebrow={L('Relevant platform capabilities')}
                    title={L('FusionEco modules for {name}', { name: st.name })}
                />
                <div className={s.grid3} data-anim-stagger="rise">
                    {solutionSlugs.map((sl) => <SolutionCard key={sl} slug={sl} />)}
                </div>
            </Section>

            {/* 6 — Product visual */}
            <Section tint="light" id="product" labelledBy="product-title">
                <SectionHeading id="product-title" eyebrow={L('In the product')} title={L(SHOTS[visualShot].caption)} sub={L('A real FusionEco screen used by {name} teams.', { name: st.name })} />
                <div className={styles.productShot} data-anim="clip">
                    <ProductShot shot={visualShot} sizes="(max-width: 1023px) 100vw, 1000px" />
                </div>
            </Section>

            {/* 7 — How it works */}
            <Section id="how-it-works" labelledBy="how-title">
                <SectionHeading id="how-title" eyebrow={L('How it works')} title={L('From connection')} accent={L('to measurable results')} />
                <StepChain steps={L(ENERGY_STEPS)} label={L('How FusionEco works for {name}', { name: st.name })} />
            </Section>

            {/* 8 — Connected architecture */}
            <Section tint="dark" id="architecture" labelledBy="architecture-title">
                <SectionHeading
                    id="architecture-title"
                    eyebrow={L('Connected architecture')}
                    title={L('Connect existing infrastructure to')}
                    accent={L('one operational view')}
                    sub={L('FusionEco reads live values from the equipment already in place through BMS connections — BACnet, Modbus, KNX, MQTT or API — and links them to the assets in your register, rather than forcing a rip-and-replace.')}
                />
                <FlowChain steps={st.flow} tone={st.tone} label={L('{name} systems connected in FusionEco', { name: st.name })} />
            </Section>

            {/* 9 — Business outcomes */}
            <Section id="benefits" labelledBy="benefits-title">
                <SectionHeading id="benefits-title" eyebrow={L('Business outcomes')} title={L('What one platform gives')} accent={L('{name} teams', { name: st.name })} />
                <div className={s.grid4} data-anim-stagger="pop">
                    {L(KEY_POINTS).slice(0, 4).map((k) => (
                        <FeatureCard key={k.title} icon={k.icon} tone={k.tone} title={k.title} desc={k.desc} topBorder inline />
                    ))}
                </div>
            </Section>

            {/* 10 — Use case */}
            <Section tint="warm" id="in-practice" labelledBy="practice-title">
                <div className={s.split}>
                    <div className={s.stack}>
                        <span className={`${s.pill} tone-${st.tone}`} data-anim="fade-in">{L('Use case')}</span>
                        <h2 id="practice-title" data-anim="fade-up">{`How ${st.name} teams use FusionEco`}</h2>
                        <InPractice role={st.inPractice.role} text={st.inPractice.text} tone={st.tone} />
                        <Checklist items={industry.solutions} tone={st.tone} />
                    </div>
                    <div data-anim="slide-end">
                        <ProductShot shot={SOLUTION_STORIES[st.pairLinks[0]].shots[0]} caption parallax />
                    </div>
                </div>
            </Section>

            {/* Other industries */}
            <Section id="other-industries" labelledBy="other-title">
                <SectionHeading id="other-title" eyebrow={L('Explore further')} title={L('Other industries we serve')} />
                <ul className={styles.others} data-anim-stagger="list">
                    {others.map((o) => (
                        <li key={o.slug}>
                            <Link href={`/industries/${o.slug}`} className={`${styles.other} tone-${INDUSTRY_STORIES[o.slug].tone}`}>
                                <Pictogram name={INDUSTRY_PICTOGRAM[o.slug]} size={26} />
                                <span>{L('CAFM for {name}', { name: L(INDUSTRY_STORIES[o.slug].name) })}</span>
                                <IconArrowRight size={14} />
                            </Link>
                        </li>
                    ))}
                </ul>
            </Section>

            {/* 12 — CTA */}
            <CtaBand
                eyebrow={L('Discuss your industry use case')}
                title={L('Ready to transform your {name} operations?', { name: st.name })}
                sub={L('Book a personalized demo and see FusionEco in action for your industry.')}
                secondary={{ href: '/industries', label: L('Explore FusionEco') }}
            />
        </>
    );
}
