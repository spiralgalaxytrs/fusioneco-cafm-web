import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import type { Metadata } from 'next';
import SplitWords from '@/components/SplitWords';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'About FusionEco | Smart CAFM & IoT Platform for the Middle East',
    description: 'FusionEco is on a mission to digitize facility management across the Middle East. Built for GCC enterprise — ISO certified, LEED compatible, Vision 2030 aligned.',
};

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return <AboutClient />;
}

function AboutClient() {
    const t = useTranslations('about');

    return (
        <div className={styles.aboutPage}>
            {/* Hero */}
            <section className={styles.aboutHero}>
                <div className={styles.heroBg} aria-hidden="true" />
                <div className={styles.heroGlow} aria-hidden="true" />
                <div className={`container ${styles.heroContent}`} data-anim-hero data-hero-intro>
                    <h1>{t('title')}</h1>
                    <p className={styles.heroSubtitle}>{t('subtitle')}</p>
                </div>
            </section>

            {/* Mission — large statement block */}
            <section className={`section ${styles.missionSection}`}>
                <div className="container">
                    <div className={`section-head ${styles.missionCard}`} data-anim="scale">
                        <h2 className={`section-title ${styles.missionTitle}`} data-anim="fade-up" data-anim-delay="0.15">{t('mission')}</h2>
                        <p className={`section-subtitle ${styles.missionText}`} data-anim="fade-up" data-anim-delay="0.25">{t('missionText')}</p>
                    </div>
                </div>
            </section>

            {/* Why FusionEco */}
            <section className="section section-light">
                <div className="container">
                    <div className="section-head">
                        <h2 className="section-title" data-anim="words"><SplitWords text={t('whyTitle')} /></h2>
                    </div>
                    <div className={styles.whyGrid} data-anim-stagger="tilt">
                        {(t.raw('whyItems') as Array<{ title: string; desc: string }>).map((item, i) => (
                            <div key={i} className={`ui-card ${styles.whyCard}`}>
                                <div className={styles.whyNumber}>0{i + 1}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.aboutCta}>
                <div className="container">
                    <div className="cta-band" data-anim="panel">
                        <div className={styles.ctaGlow} aria-hidden="true" data-parallax-x />
                        <div className="cta-band__copy">
                            <h2 data-anim="words"><SplitWords text={t('ctaTitle')} /></h2>
                            <p>{t('ctaSubtitle')}</p>
                        </div>
                        <div className="cta-band__actions">
                            <Link href="/book-demo" className="btn btn-accent btn-lg">{t('cta')}</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
