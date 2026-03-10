import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import type { Metadata } from 'next';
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
                <div className={styles.heroBg} />
                <div className={`container ${styles.heroContent}`}>
                    <h1>{t('title')}</h1>
                    <p className={styles.heroSubtitle}>{t('subtitle')}</p>
                </div>
            </section>

            {/* Mission */}
            <section className={`section ${styles.missionSection}`}>
                <div className="container">
                    <div className={styles.missionCard}>
                        <h2>{t('mission')}</h2>
                        <p>{t('missionText')}</p>
                    </div>
                </div>
            </section>

            {/* Why FusionEco */}
            <section className={`section section-light`}>
                <div className="container">
                    <h2 className="section-title">{t('whyTitle')}</h2>
                    <div className={styles.whyGrid}>
                        {(t.raw('whyItems') as Array<{ title: string; desc: string }>).map((item, i) => (
                            <div key={i} className={styles.whyCard}>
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
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ color: '#fff', marginBottom: '1rem' }}>{t('ctaTitle')}</h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', maxWidth: 500, marginInline: 'auto' }}>{t('ctaSubtitle')}</p>
                    <Link href="/book-demo" className="btn btn-accent btn-lg">{t('cta')}</Link>
                </div>
            </section>
        </div>
    );
}
