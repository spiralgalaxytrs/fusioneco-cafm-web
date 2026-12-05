import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import {
    IconBarChart, IconZap, IconWrench, IconPackage,
    IconCheckCircle, IconMessageCircle, IconShield, IconUsers, IconArrowRight
} from '@/components/Icons';
import { buildMetadata } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import styles from './page.module.css';

type Props = {
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const L = localizer(locale);
    return buildMetadata({
        path: '/book-demo',
        locale,
        title: L('Book Your Free Demo | FusionEco CAFM Platform'),
        description: L('Book a free 30-minute personalized demo of FusionEco — the smart CAFM & IoT platform. See exactly how we solve your facility management challenges. No commitment required.'),
    });
}

export default async function BookDemoPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return <BookDemoClient />;
}

function BookDemoClient() {
    const L = localizer(useLocale());
    const t = useTranslations('demoForm');
    const tc = useTranslations('notFound');

    const eventSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: L('FusionEco CAFM Platform Demo'),
        description: L('Personalized 30-minute demo of the FusionEco CAFM & IoT platform'),
        provider: { '@id': 'https://fusionaitechnologies.com/#organization' },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
            />
            <section className={styles.demoPage} id="book-demo">
                {/* Premium Background Elements */}
                <div className={styles.premiumBg} aria-hidden="true">
                    <div className={styles.glowTopRight} />
                    <div className={styles.glowBottomLeft} />
                    <div className={styles.gridOverlay} />
                </div>

                <div className={`container ${styles.demoContainer}`}>
                    <Link href="/" className={styles.backHome}>
                        <span className={styles.backIcon} aria-hidden="true"><IconArrowRight size={16} /></span>
                        {tc('home')}
                    </Link>
                    <div className={styles.headerSection} data-hero-intro>
                        <span className={styles.badge}><span className={styles.inlineIcon} aria-hidden="true"><IconZap size={14} /></span> {L('Live Platform Tour')}</span>
                        <h1 className={styles.formTitle}>{t('title')}</h1>
                        <p className={styles.formSubtitle}>{t('subtitle')}</p>
                    </div>

                    <div className={styles.demoLayout}>
                        {/* Info side (start column) */}
                        <div className={styles.infoSide} data-anim="slide-start">
                            <div className={styles.benefitsWrapper}>
                                <h3>{L('What you’ll get from the demo:')}</h3>
                                <ul className={styles.benefitsList} data-anim-stagger="slide">
                                    {(t.raw('benefits') as string[]).map((benefit: string, i: number) => (
                                        <li key={i} className={styles.benefitItem}>
                                            <span className={styles.checkIcon} aria-hidden="true"><IconCheckCircle size={20} /></span>
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className={styles.productShowcase}>
                                <div className={styles.glassCard}>
                                    <div className={styles.cardHeader}>
                                        <div className={styles.dots} aria-hidden="true">
                                            <span /><span /><span />
                                        </div>
                                    </div>
                                    <div className={styles.featureGrid} data-anim-stagger="pop">
                                        <div className={styles.featureItem}>
                                            <div className={styles.iconBox} aria-hidden="true"><IconBarChart size={20} /></div>
                                            <span>{L('PPM Dashboard')}</span>
                                        </div>
                                        <div className={styles.featureItem}>
                                            <div className={styles.iconBox} aria-hidden="true"><IconZap size={20} /></div>
                                            <span>{L('Energy Monitor')}</span>
                                        </div>
                                        <div className={styles.featureItem}>
                                            <div className={styles.iconBox} aria-hidden="true"><IconWrench size={20} /></div>
                                            <span>{L('Work Orders')}</span>
                                        </div>
                                        <div className={styles.featureItem}>
                                            <div className={styles.iconBox} aria-hidden="true"><IconPackage size={20} /></div>
                                            <span>{L('Asset Tracker')}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.trustBanner} data-anim-stagger="pop">
                                <div className={styles.trustItem}>
                                    <span className={styles.trustIcon} aria-hidden="true"><IconUsers size={24} /></span>
                                    <div className={styles.trustText}>
                                        <strong>500+</strong>
                                        <span>{L('Facilities Managed')}</span>
                                    </div>
                                </div>
                                <div className={styles.trustItem}>
                                    <span className={styles.trustIcon} aria-hidden="true"><IconShield size={24} /></span>
                                    <div className={styles.trustText}>
                                        <strong>{L('Enterprise')}</strong>
                                        <span>{L('Grade Security')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form side (end column, elevated card) */}
                        <div className={styles.formSide} data-anim="slide-end">
                            <div className={styles.formContainer}>
                                <div className={styles.formHeader}>
                                    <h2>{L('Request your demo')}</h2>
                                    <p>{L('Fill out the form below and our experts will contact you shortly.')}</p>
                                </div>
                                <form className={styles.form} id="demo-request-form">
                                    <div className={styles.formRow}>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="demo-name">{t('name')}</label>
                                            <input className="form-input" type="text" id="demo-name" name="name" required placeholder={L('John Doe')} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="demo-job">{t('jobTitle')}</label>
                                            <input className="form-input" type="text" id="demo-job" name="jobTitle" required placeholder={L('Facility Manager')} />
                                        </div>
                                    </div>

                                    <div className={styles.formRow}>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="demo-company">{t('company')}</label>
                                            <input className="form-input" type="text" id="demo-company" name="company" required placeholder={L('Company LLC')} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="demo-email">{t('email')}</label>
                                            <input className="form-input" type="email" id="demo-email" name="email" required placeholder="john@company.com" />
                                        </div>
                                    </div>

                                    <div className={styles.formRow}>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="demo-phone">{t('phone')}</label>
                                            <input className="form-input" type="tel" id="demo-phone" name="phone" required placeholder="+971 50 XXXXXXX" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="demo-country">{t('country')}</label>
                                            <div className={styles.selectWrapper}>
                                                <select className={`form-input ${styles.select}`} id="demo-country" name="country" required defaultValue="">
                                                    <option value="" disabled hidden>{L('Select Country')}</option>
                                                    <option value="UAE">{L('United Arab Emirates')}</option>
                                                    <option value="Saudi Arabia">{L('Saudi Arabia')}</option>
                                                    <option value="Qatar">{L('Qatar')}</option>
                                                    <option value="Kuwait">{L('Kuwait')}</option>
                                                    <option value="Bahrain">{L('Bahrain')}</option>
                                                    <option value="Oman">{L('Oman')}</option>
                                                    <option value="Other">{L('Other')}</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="demo-usecase">{t('useCase')}</label>
                                        <div className={styles.selectWrapper}>
                                            <select className={`form-input ${styles.select}`} id="demo-usecase" name="useCase" required defaultValue="">
                                                <option value="" disabled hidden>{t('useCase')}</option>
                                                {(t.raw('useCaseOptions') as string[]).map((opt: string, i: number) => (
                                                    <option key={i} value={opt}>{opt}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <button type="submit" className={styles.submitBtn} id="demo-submit">
                                        {t('submit')} <span className={styles.inlineIcon} aria-hidden="true"><IconCheckCircle size={18} /></span>
                                    </button>
                                </form>

                                <div className={styles.formFooter}>
                                    <p>{L('Need immediate assistance?')}</p>
                                    <a
                                        href="https://wa.me/971XXXXXXXXXX"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.whatsappBtn}
                                        id="demo-whatsapp"
                                    >
                                        <span className={styles.inlineIcon} aria-hidden="true"><IconMessageCircle size={18} /></span> {t('whatsapp')}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
