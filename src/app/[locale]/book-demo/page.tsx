import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'Book Your Free Demo | FusionEco CAFM Platform',
    description: 'Book a free 30-minute personalized demo of FusionEco — the smart CAFM & IoT platform. See exactly how we solve your facility management challenges. No commitment required.',
    openGraph: {
        title: 'Book a Free Demo — FusionEco CAFM Platform',
        description: 'See the FusionEco CAFM platform in action. Book a personalized 30-minute walkthrough with our team.',
    },
};

type Props = {
    params: Promise<{ locale: string }>;
};

export default async function BookDemoPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return <BookDemoClient />;
}

function BookDemoClient() {
    const t = useTranslations('demoForm');

    const eventSchema = {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: 'FusionEco CAFM Platform Demo',
        description: 'Personalized 30-minute demo of the FusionEco CAFM & IoT platform',
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        organizer: {
            '@type': 'Organization',
            name: 'FusionEco',
            url: 'https://fusionaitechnologies.com',
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
            />
            <section className={styles.demoPage} id="book-demo">
                <div className={styles.bgDecor}>
                    <div className={styles.bgOrb1} />
                    <div className={styles.bgOrb2} />
                </div>
                <div className={`container ${styles.demoContent}`}>
                    <div className={styles.demoGrid}>
                        {/* Form Side */}
                        <div className={styles.formSide}>
                            <h1 className={styles.formTitle}>{t('title')}</h1>
                            <p className={styles.formSubtitle}>{t('subtitle')}</p>

                            <form className={styles.form} id="demo-request-form">
                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="demo-name">{t('name')}</label>
                                        <input className="form-input" type="text" id="demo-name" name="name" required placeholder={t('name')} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="demo-job">{t('jobTitle')}</label>
                                        <input className="form-input" type="text" id="demo-job" name="jobTitle" required placeholder={t('jobTitle')} />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="demo-company">{t('company')}</label>
                                        <input className="form-input" type="text" id="demo-company" name="company" required placeholder={t('company')} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="demo-email">{t('email')}</label>
                                        <input className="form-input" type="email" id="demo-email" name="email" required placeholder={t('email')} />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="demo-phone">{t('phone')}</label>
                                        <input className="form-input" type="tel" id="demo-phone" name="phone" required placeholder="+971 XX XXX XXXX" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="demo-country">{t('country')}</label>
                                        <select className="form-input" id="demo-country" name="country" required>
                                            <option value="">{t('country')}</option>
                                            <option value="UAE">UAE</option>
                                            <option value="Saudi Arabia">Saudi Arabia</option>
                                            <option value="Qatar">Qatar</option>
                                            <option value="Kuwait">Kuwait</option>
                                            <option value="Bahrain">Bahrain</option>
                                            <option value="Oman">Oman</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="demo-usecase">{t('useCase')}</label>
                                    <select className="form-input" id="demo-usecase" name="useCase" required>
                                        <option value="">{t('useCase')}</option>
                                        {(t.raw('useCaseOptions') as string[]).map((opt: string, i: number) => (
                                            <option key={i} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                </div>

                                <button type="submit" className="btn btn-accent btn-lg w-full" id="demo-submit">
                                    {t('submit')} →
                                </button>
                            </form>
                        </div>

                        {/* Benefits Side */}
                        <div className={styles.benefitsSide}>
                            <div className={styles.benefitsCard}>
                                <div className={styles.productPreview}>
                                    <div className={styles.previewHeader}>
                                        <div className={styles.previewDots}>
                                            <span /><span /><span />
                                        </div>
                                    </div>
                                    <div className={styles.previewBody}>
                                        <div className={styles.previewWidget}>📊 PPM Dashboard</div>
                                        <div className={styles.previewWidget}>⚡ Energy Monitor</div>
                                        <div className={styles.previewWidget}>🔧 Work Orders</div>
                                        <div className={styles.previewWidget}>📦 Asset Tracker</div>
                                    </div>
                                </div>

                                <ul className={styles.benefitsList}>
                                    {(t.raw('benefits') as string[]).map((benefit: string, i: number) => (
                                        <li key={i} className={styles.benefitItem}>
                                            <span className={styles.benefitCheck}>✓</span>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>

                                <div className={styles.trustSection}>
                                    <p className={styles.trustText}>{t('trust')}</p>
                                    <div className={styles.trustGrid}>
                                        {['Client A', 'Client B', 'Client C'].map((name, i) => (
                                            <div key={i} className={styles.trustItem}>{name}</div>
                                        ))}
                                    </div>
                                </div>

                                <a
                                    href="https://wa.me/971XXXXXXXXXX"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.whatsappLink}
                                    id="demo-whatsapp"
                                >
                                    💬 {t('whatsapp')}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
