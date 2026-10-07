import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'Pricing | FusionEco CAFM & IoT Platform',
    description: 'Explore FusionEco CAFM pricing plans — Starter, Professional, and Enterprise. Get a custom quote tailored to your facility management needs in UAE, KSA, and GCC.',
};

type Props = { params: Promise<{ locale: string }> };

export default async function PricingPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return <PricingClient />;
}

function PricingClient() {
    const t = useTranslations('pricing');

    const plans = t.raw('plans') as Array<{
        name: string;
        price: string;
        desc: string;
        features: string[];
    }>;

    return (
        <div className={styles.pricingPage}>
            <section className={styles.pricingHero}>
                <div className={styles.heroBg} aria-hidden="true" />
                <div className={styles.heroGlow} aria-hidden="true" />
                <div className={`container ${styles.heroContent}`} data-anim-hero data-hero-intro>
                    <h1>{t('title')}</h1>
                    <p className={styles.heroSubtitle}>{t('subtitle')}</p>
                </div>
            </section>

            <section className={styles.pricingCards}>
                <div className="container">
                    <div className={styles.plansGrid} data-anim-stagger="rise">
                        {plans.map((plan, i) => (
                            <div
                                key={i}
                                className={`${styles.planCard} ${i === 1 ? styles.popular : ''}`}
                            >
                                {i === 1 && <div className={styles.popularBadge}>{t('popular')}</div>}
                                <div className={styles.planHeader}>
                                    <span className={styles.planIndex} aria-hidden="true">0{i + 1}</span>
                                    <h3 className={styles.planName}>{plan.name}</h3>
                                    <div className={styles.planPrice}>{plan.price}</div>
                                    <p className={styles.planDesc}>{plan.desc}</p>
                                </div>
                                <ul className={styles.featuresList}>
                                    {plan.features.map((feature: string, fi: number) => (
                                        <li key={fi}>
                                            <span className={styles.featureCheck} aria-hidden="true">✓</span>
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
                </div>
            </section>
        </div>
    );
}
