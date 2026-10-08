import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { PLATFORM_PARTS, KEY_POINTS, type Tone } from '@/data/platform';
import { buildMetadata } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import {
    PageHero, HeroActions, Section, SectionHeading, FeatureCard, FlowChain, Outcomes, CtaBand, ProductShot, siteStyles as s,
} from '@/components/site';
import { CONNECT_FLOW } from '@/data/platform';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const L = localizer(locale);
    return buildMetadata({
        path: '/about',
        locale,
        title: L('About FusionEco | Smart CAFM & IoT Platform for the Middle East'),
        description: L('FusionEco is on a mission to digitize facility management across the Middle East with one CAFM platform that connects building data, maintenance, a digital twin and construction handover.'),
    });
}

const WHY_TONES: Tone[] = ['teal', 'amber', 'sky', 'indigo'];
const WHY_ICONS = ['globe', 'shield', 'cpu', 'trending-up'];

export default async function AboutPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const L = localizer(locale);
    const t = await getTranslations('about');
    const why = t.raw('whyItems') as { title: string; desc: string }[];

    return (
        <>
            <PageHero
                locale={locale}
                crumbs={[{ name: L('Home'), path: '/' }, { name: L('About'), path: '/about' }]}
                eyebrow={L('About FusionEco')}
                title={t('title')}
                lead={t('subtitle')}
                actions={<HeroActions primary={{ href: '/book-demo', label: t('cta') }} secondary={{ href: '/solutions', label: L('Explore the platform') }} />}
                visual={<ProductShot shot="estateDashboard" priority sizes="(max-width: 959px) 100vw, 620px" />}
            />

            {/* Context: mission */}
            <Section id="mission" labelledBy="mission-title">
                <div className={s.split}>
                    <div className={s.stack}>
                        <span className={s.pill} data-anim="fade-in">{t('mission')}</span>
                        <h2 id="mission-title" data-anim="fade-up">{L('Making buildings smarter and operations smoother')}</h2>
                        <p data-anim="fade-up">{t('missionText')}</p>
                    </div>
                    <div className={s.stack}>
                        <FeatureCard icon="layers" tone="teal" title={L('One building record')} desc={L('Every part of the platform reads the same buildings, floors, spaces and assets — so data is entered once and used everywhere.')} topBorder />
                        <FeatureCard icon="sparkles" tone="violet" title={L('AI suggests, people decide')} desc={L('AI features draft, rank and explain. They do not change records on their own.')} topBorder />
                    </div>
                </div>
            </Section>

            {/* Core content: the platform */}
            <Section tint="light" id="platform" labelledBy="platform-title">
                <SectionHeading
                    id="platform-title"
                    eyebrow={L('What we built')}
                    title={L('Five connected parts.')}
                    accent={L('One system.')}
                    sub={L('Each part adds something the next one needs — from construction handover to daily operations.')}
                />
                <div className={s.grid3} data-anim-stagger="rise">
                    {L(PLATFORM_PARTS).map((p) => (
                        <FeatureCard key={p.key} href={p.href} icon={p.icon} tone={p.tone} title={p.title} desc={p.summary} linkLabel={L('Explore {name}', { name: p.title })} topBorder />
                    ))}
                </div>
                <div className={s.mt24}>
                    <FlowChain steps={L(CONNECT_FLOW)} tone="teal" label={L('How the five parts connect')} />
                </div>
            </Section>

            {/* Why */}
            <Section id="why" labelledBy="why-title">
                <SectionHeading id="why-title" eyebrow={L('Why FusionEco')} title={t('whyTitle')} />
                <div className={s.grid4} data-anim-stagger="rise">
                    {why.map((w, i) => (
                        <FeatureCard key={w.title} icon={WHY_ICONS[i % WHY_ICONS.length]} tone={WHY_TONES[i % WHY_TONES.length]} title={w.title} desc={w.desc} topBorder />
                    ))}
                </div>
            </Section>

            {/* Benefits */}
            <Section tint="dark" id="principles" labelledBy="principles-title">
                <SectionHeading id="principles-title" eyebrow={L('How we design the platform')} title={L('Principles behind')} accent={L('every feature')} />
                <Outcomes items={L(KEY_POINTS)} />
            </Section>

            <CtaBand title={t('ctaTitle')} sub={t('ctaSubtitle')} primary={{ href: '/book-demo', label: t('cta') }} />
        </>
    );
}
