import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import { PLATFORM_PARTS } from '@/data/platform';
import { PageHero, HeroActions, Section, SectionHeading, FeatureCard, CtaBand, siteStyles as s } from '@/components/site';
import { getIcon } from '@/utils/iconMap';
import styles from './page.module.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const L = localizer(locale);
    return buildMetadata({
        path: '/pricing',
        locale,
        title: L('Pricing | FusionEco CAFM & IoT Platform'),
        description: L('Explore FusionEco CAFM pricing plans — Starter, Professional, and Enterprise. Get a custom quote tailored to your facility management needs in UAE, KSA, and GCC.'),
    });
}

export default async function PricingPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const L = localizer(locale);
    const t = await getTranslations('pricing');
    const plans = t.raw('plans') as { name: string; price: string; desc: string; features: string[] }[];

    return (
        <>
            <PageHero
                locale={locale}
                crumbs={[{ name: L('Home'), path: '/' }, { name: L('Pricing'), path: '/pricing' }]}
                eyebrow={L('Plans & pricing')}
                title={t('title')}
                lead={t('subtitle')}
                actions={<HeroActions primary={{ href: '/book-demo', label: t('cta') }} secondary={{ href: '#plans', label: L('Compare plans') }} />}
            />

            <Section id="plans" labelledBy="plans-title">
                <SectionHeading id="plans-title" eyebrow={L('Choose a plan')} title={L('Plans that grow with')} accent={L('your portfolio')} sub={L('Every plan is priced to your buildings, users and modules. Talk to us for a tailored quote.')} />
                <div className={styles.plansGrid} data-anim-stagger="rise">
                    {plans.map((plan, i) => (
                        <div key={plan.name} className={`${styles.planCard} ${i === 1 ? styles.popular : ''}`}>
                            {i === 1 && <div className={styles.popularBadge}>{t('popular')}</div>}
                            <div className={styles.planHeader}>
                                <span className={styles.planIndex} aria-hidden="true">0{i + 1}</span>
                                <h3 className={styles.planName}>{plan.name}</h3>
                                <div className={styles.planPrice}>{plan.price}</div>
                                <p className={styles.planDesc}>{plan.desc}</p>
                            </div>
                            <ul className={styles.featuresList}>
                                {plan.features.map((feature) => (
                                    <li key={feature}>
                                        <span className={styles.featureCheck} aria-hidden="true">{getIcon('check', 14)}</span>
                                        <span className={styles.featureText}>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className={styles.planFoot}>
                                <Link href="/book-demo" className={`btn ${i === 1 ? 'btn-accent' : 'btn-primary'} btn-lg w-full ${styles.planCta}`}>
                                    {t('cta')}
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section tint="light" id="whats-included" labelledBy="included-title">
                <SectionHeading id="included-title" eyebrow={L('The platform')} title={L('Start with what you need.')} accent={L('Add parts later.')} sub={L('All parts share one building record, so adding a module never means moving data.')} />
                <div className={s.grid3} data-anim-stagger="rise">
                    {L(PLATFORM_PARTS).map((p) => (
                        <FeatureCard key={p.key} href={p.href} icon={p.icon} tone={p.tone} title={p.title} desc={p.summary} linkLabel={L('See what it includes')} inline />
                    ))}
                </div>
            </Section>

            <CtaBand title={L('Get a quote for your portfolio')} sub={L('Book a personalized walkthrough and receive a tailored pricing quote.')} primary={{ href: '/book-demo', label: t('cta') }} />
        </>
    );
}
