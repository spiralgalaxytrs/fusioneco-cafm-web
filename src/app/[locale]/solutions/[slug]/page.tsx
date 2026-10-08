import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getSolutionBySlug, getAllSolutionSlugs } from '@/data/solutions';
import { getIndustryBySlug } from '@/data/industries';
import { getSolutionKeywords } from '@/data/seo-keywords';
import { SHOTS, type Tone } from '@/data/platform';
import { SOLUTION_STORIES, PART_META, INDUSTRY_STORIES, industriesForSolution } from '@/data/stories';
import { PART_ARCHITECTURE } from '@/data/energy';
import Pictogram, { SOLUTION_PICTOGRAM } from '@/components/Pictogram';
import { buildMetadata, faqSchema } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import { getIcon } from '@/utils/iconMap';
import {
    SolutionCard, IndustryCard, PageHero, HeroActions, Section, SectionHeading, FeatureCard, ProductShot, FlowChain, Checklist,
    InPractice, Outcomes, CtaBand, FaqCards, JsonLd, siteStyles as s,
} from '@/components/site';
import styles from './page.module.css';

const CYCLE: Tone[] = ['teal', 'sky', 'indigo', 'amber', 'emerald', 'rose'];
const cycleFrom = (start: Tone) => {
    const i = CYCLE.indexOf(start);
    return i < 0 ? CYCLE : [...CYCLE.slice(i), ...CYCLE.slice(0, i)];
};

/** Unknown slugs get a real 404 status instead of a streamed not-found page. */
export const dynamicParams = false;

export function generateStaticParams() {
    return getAllSolutionSlugs().flatMap((slug) => [
        { locale: 'en', slug },
        { locale: 'ar', slug },
    ]);
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale, slug } = await params;
    const L = localizer(locale);
    const raw = getSolutionBySlug(slug);
    if (!raw) return {};
    const solution = L(raw);
    const story = L(SOLUTION_STORIES[slug]);
    return buildMetadata({
        path: `/solutions/${slug}`,
        locale,
        title: solution.metaTitle,
        description: solution.metaDescription,
        keywords: getSolutionKeywords(slug),
        image: { url: SHOTS[story.shots[0]].src, width: 1600, height: 900, alt: L(SHOTS[story.shots[0]].alt) },
    });
}

export default async function SolutionPage({ params }: Props) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    const L = localizer(locale);

    const raw = getSolutionBySlug(slug);
    if (!raw) notFound();
    const solution = L(raw);
    const story = L(SOLUTION_STORIES[slug]);
    const part = L(PART_META[story.part]);
    const tones = cycleFrom(story.tone);
    const [heroShot, problemShot, darkShot] = story.shots;
    // Layout varies by platform part so neighbouring solution pages don't read as copies.
    const flip = story.part === 'bms' || story.part === 'dt' || story.part === 'ai';

    const related = solution.relatedSolutions.map((r) => ({ slug: r, sol: getSolutionBySlug(r)!, st: SOLUTION_STORIES[r] })).filter((r) => r.sol);
    const relatedIndustries = industriesForSolution(slug).map((k) => ({ slug: k, ind: getIndustryBySlug(k)!, st: INDUSTRY_STORIES[k] }));

    const crumbs = [
        { name: L('Home'), path: '/' },
        { name: L('Solutions'), path: '/solutions' },
        { name: story.name, path: `/solutions/${slug}` },
    ];

    return (
        <>
            {solution.faqs.length > 0 && <JsonLd data={faqSchema(solution.faqs)} />}

            {/* 1–2 — Breadcrumb + hero */}
            <PageHero
                locale={locale}
                crumbs={crumbs}
                eyebrow={part.label}
                title={solution.h1}
                lead={solution.description}
                chips={solution.features.slice(0, 4).map((f) => f.title)}
                actions={<HeroActions primary={{ href: '/book-demo', label: L('Book a Demo') }} secondary={{ href: '#how-fusioneco-solves-it', label: L('Explore {name}', { name: story.name }) }} />}
                visual={<ProductShot shot={heroShot} priority sizes="(max-width: 959px) 100vw, 620px" caption />}
                strip={solution.howItWorks.map((h) => ({ label: L('Step {step}', { step: h.step }), value: h.title }))}
            />

            {/* 3 — Problem */}
            <Section id="challenge" labelledBy="challenge-title">
                <div className={s.split}>
                    <div className={s.stack}>
                        <span className={`${s.pill} tone-rose`} data-anim="fade-in">{L('The challenge')}</span>
                        <h2 id="challenge-title" data-anim="fade-up">{L('What problem does {name} solve?', { name: story.name })}</h2>
                        <p data-anim="fade-up">{story.challenge}</p>
                        <div className={s.actions} data-anim="fade-up">
                            <Link href="/book-demo" className="btn btn-primary">{L('Evaluate {name}', { name: story.name })}</Link>
                            <a href="#capabilities" className="btn btn-outline">{L('See key capabilities')}</a>
                        </div>
                    </div>
                    <ul className={styles.painGrid} data-anim-stagger="pop">
                        {story.challengePoints.map((p) => (
                            <li key={p} className={styles.pain}>
                                <span className={styles.painIcon} aria-hidden="true">{getIcon('bell', 16)}</span>
                                <span>{p}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Section>

            {/* 4 — Solution explanation */}
            <Section tint="dark" id="how-fusioneco-solves-it" labelledBy="solve-title">
                <div className={`${s.split} ${s.splitWide} ${flip ? styles.flip : ''}`}>
                    <div data-anim={flip ? 'slide-end' : 'slide-start'}>
                        <ProductShot shot={darkShot} caption parallax />
                    </div>
                    <div className={s.stack}>
                        <span className={`${s.pill} ${styles.pillOnDark}`}>
                            <Pictogram name={SOLUTION_PICTOGRAM[slug]} size={18} /> {part.label}
                        </span>
                        <h2 id="solve-title" data-anim="fade-up">{L('How FusionEco solves it')}</h2>
                        <p data-anim="fade-up">{story.summary}</p>
                        <Checklist items={story.approach} tone={story.tone} />
                        <div className={s.actions}>
                            <Link href="/book-demo" className="btn btn-primary">{L('Book a Demo')}</Link>
                            <Link href="/pricing" className={s.btnGhostDark}>{L('Get a Proposal')}</Link>
                        </div>
                    </div>
                </div>
            </Section>

            {/* 5 — Key capabilities */}
            <Section id="capabilities" labelledBy="capabilities-title">
                <SectionHeading
                    id="capabilities-title"
                    eyebrow={L('Key capabilities')}
                    title={L('Everything your team needs for {name}.', { name: story.name })}
                    accent={L('Built in.')}
                    sub={L('{length} capabilities included with FusionEco {name}.', { length: solution.features.length, name: story.name })}
                />
                <div className={s.grid3} data-anim-stagger="rise">
                    {solution.features.map((f, i) => (
                        <FeatureCard key={f.title} icon={f.icon} tone={tones[i % tones.length]} title={f.title} desc={f.desc} topBorder inline />
                    ))}
                </div>
            </Section>

            {/* 6 — Product visual */}
            <Section tint="light" id="product" labelledBy="product-title">
                <SectionHeading
                    id="product-title"
                    eyebrow={L('In the product')}
                    title={L('{name} in the running platform', { name: story.name })}
                    sub={L(SHOTS[problemShot].caption)}
                />
                <div className={styles.productShot} data-anim="clip">
                    <ProductShot shot={problemShot} sizes="(max-width: 1023px) 100vw, 1000px" />
                </div>
            </Section>

            {/* 7 — How it works */}
            <Section tint="warm" id="how-it-works" labelledBy="how-title">
                <SectionHeading id="how-title" eyebrow={L('How it works')} title={L('Getting started with {name}', { name: story.name })} sub={L('Four steps from set-up to everyday use.')} />
                <FlowChain steps={solution.howItWorks.map((h) => ({ title: h.title, desc: h.desc }))} tone={story.tone} label={L('How {name} works', { name: story.name })} />
            </Section>

            {/* 8 — Connected architecture */}
            <Section tint="dark" id="architecture" labelledBy="arch-title">
                <SectionHeading
                    id="arch-title"
                    eyebrow={L('Connected architecture')}
                    title={L('Where it fits in')}
                    accent={L('your building')}
                    sub={L('FusionEco works with the systems and records you already have — every part reads the same buildings, spaces and assets.')}
                />
                <FlowChain steps={L(PART_ARCHITECTURE[story.part])} tone={story.tone} label={L('{name} architecture', { name: story.name })} />
            </Section>

            {/* 9 — Business outcomes */}
            <Section id="benefits" labelledBy="benefits-title">
                <SectionHeading id="benefits-title" eyebrow={L('Business outcomes')} title={L('What changes for')} accent={L('your operations')} />
                <Outcomes items={story.outcomes.map((o, i) => ({ ...o, tone: tones[i % tones.length] }))} />
            </Section>

            {/* 10 — Use cases */}
            <Section tint="light" id="use-cases" labelledBy="usecases-title">
                <SectionHeading
                    id="usecases-title"
                    eyebrow={L('Use cases')}
                    title={L('How teams use {name}', { name: story.name })}
                    accent={relatedIndustries.length > 0 ? L('by industry') : undefined}
                />
                <div className={styles.usecase}>
                    <InPractice text={story.inPractice} tone={story.tone} />
                </div>
                {relatedIndustries.length > 0 && (
                    <div className={s.grid3} data-anim-stagger="rise">
                        {relatedIndustries.map(({ slug: is, st }) => <IndustryCard key={is} slug={is} pair={Math.max(0, st.pairLinks.indexOf(slug))} />)}
                    </div>
                )}
                <h3 className={styles.subHead}>{L('Related solutions')}</h3>
                <div className={s.grid3} data-anim-stagger="rise">
                    {related.map(({ slug: rs }) => <SolutionCard key={rs} slug={rs} />)}
                </div>
            </Section>

            {/* 11 — FAQ */}
            <FaqCards title={L('Questions about {name}', { name: story.name })} faqs={solution.faqs} tint="plain" sub={L('Concise answers based on the solution information on this page.')} />

            {/* 12 — CTA */}
            <CtaBand
                title={L('Ready to see {name} in action?', { name: story.name })}
                sub={L('Book a 30-minute demo and see how FusionEco transforms your facility operations.')}
                secondary={{ href: '/solutions', label: L('Explore FusionEco') }}
            />
        </>
    );
}
