import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { PLATFORM_PARTS, KEY_POINTS, type Tone } from '@/data/platform';
import { buildMetadata } from '@/lib/seo';
import {
    PageHero, HeroActions, Section, SectionHeading, FeatureCard, FlowChain, Outcomes, CtaBand, ProductShot, siteStyles as s,
} from '@/components/site';
import { CONNECT_FLOW } from '@/data/platform';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return buildMetadata({
        path: '/about',
        locale,
        title: 'About FusionEco | Smart CAFM & IoT Platform for the Middle East',
        description: 'FusionEco is on a mission to digitize facility management across the Middle East with one CAFM platform that connects building data, maintenance, a digital twin and construction handover.',
    });
}

const WHY_TONES: Tone[] = ['teal', 'amber', 'sky', 'indigo'];
const WHY_ICONS = ['globe', 'shield', 'cpu', 'trending-up'];

export default async function AboutPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations('about');
    const why = t.raw('whyItems') as { title: string; desc: string }[];

    return (
        <>
            <PageHero
                locale={locale}
                crumbs={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]}
                eyebrow="About FusionEco"
                title={t('title')}
                lead={t('subtitle')}
                actions={<HeroActions primary={{ href: '/book-demo', label: t('cta') }} secondary={{ href: '/solutions', label: 'Explore the platform' }} />}
                visual={<ProductShot shot="estateDashboard" priority sizes="(max-width: 959px) 100vw, 620px" />}
            />

            {/* Context: mission */}
            <Section id="mission" labelledBy="mission-title">
                <div className={s.split}>
                    <div className={s.stack}>
                        <span className={s.pill} data-anim="fade-in">{t('mission')}</span>
                        <h2 id="mission-title" data-anim="fade-up">Making buildings smarter and operations smoother</h2>
                        <p data-anim="fade-up">{t('missionText')}</p>
                    </div>
                    <div className={s.stack}>
                        <FeatureCard icon="layers" tone="teal" title="One building record" desc="Every part of the platform reads the same buildings, floors, spaces and assets — so data is entered once and used everywhere." topBorder />
                        <FeatureCard icon="sparkles" tone="violet" title="AI suggests, people decide" desc="AI features draft, rank and explain. They do not change records on their own." topBorder />
                    </div>
                </div>
            </Section>

            {/* Core content: the platform */}
            <Section tint="light" id="platform" labelledBy="platform-title">
                <SectionHeading
                    id="platform-title"
                    eyebrow="What we built"
                    title="Five connected parts."
                    accent="One system."
                    sub="Each part adds something the next one needs — from construction handover to daily operations."
                />
                <div className={s.grid3} data-anim-stagger="rise">
                    {PLATFORM_PARTS.map((p) => (
                        <FeatureCard key={p.key} href={p.href} icon={p.icon} tone={p.tone} title={p.title} desc={p.summary} linkLabel={`Explore ${p.title.toLowerCase()}`} topBorder />
                    ))}
                </div>
                <div className={s.mt24}>
                    <FlowChain steps={CONNECT_FLOW} tone="teal" label="How the five parts connect" />
                </div>
            </Section>

            {/* Why */}
            <Section id="why" labelledBy="why-title">
                <SectionHeading id="why-title" eyebrow="Why FusionEco" title={t('whyTitle')} />
                <div className={s.grid4} data-anim-stagger="rise">
                    {why.map((w, i) => (
                        <FeatureCard key={w.title} icon={WHY_ICONS[i % WHY_ICONS.length]} tone={WHY_TONES[i % WHY_TONES.length]} title={w.title} desc={w.desc} topBorder />
                    ))}
                </div>
            </Section>

            {/* Benefits */}
            <Section tint="dark" id="principles" labelledBy="principles-title">
                <SectionHeading id="principles-title" eyebrow="How we design the platform" title="Principles behind" accent="every feature" />
                <Outcomes items={KEY_POINTS} />
            </Section>

            <CtaBand title={t('ctaTitle')} sub={t('ctaSubtitle')} primary={{ href: '/book-demo', label: t('cta') }} />
        </>
    );
}
