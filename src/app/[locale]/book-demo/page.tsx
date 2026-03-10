import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import {
    IconBarChart, IconZap, IconWrench, IconPackage,
    IconCheckCircle, IconMessageCircle, IconShield, IconUsers
} from '@/components/Icons';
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
                {/* Premium Background Elements */}
                <div className={styles.premiumBg}>
                    <div className={styles.glowTopRight} />
                    <div className={styles.glowBottomLeft} />
                    <div className={styles.gridOverlay} />
                </div>

                <div className={`container ${styles.demoContainer}`}>
                    <div className={styles.headerSection}>
                        <span className={styles.badge}><IconZap size={14} /> Live Platform Tour</span>
                        <h1 className={styles.formTitle}>{t('title')}</h1>
                        <p className={styles.formSubtitle}>{t('subtitle')}</p>
                    </div>

                    <div className={styles.demoLayout}>
                        {/* Benefits Side - Redesigned */}
                        <div className={styles.infoSide}>
                            <div className={styles.productShowcase}>
                                <div className={styles.glassCard}>
                                    <div className={styles.cardHeader}>
                                        <div className={styles.dots}>
                                            <span /><span /><span />
                                        </div>
                                    </div>
                                    <div className={styles.featureGrid}>
                                        <div className={styles.featureItem}>
                                            <div className={styles.iconBox}><IconBarChart size={20} /></div>
                                            <span>PPM Dashboard</span>
                                        </div>
                                        <div className={styles.featureItem}>
                                            <div className={styles.iconBox}><IconZap size={20} /></div>
                                            <span>Energy Monitor</span>
                                        </div>
                                        <div className={styles.featureItem}>
                                            <div className={styles.iconBox}><IconWrench size={20} /></div>
                                            <span>Work Orders</span>
                                        </div>
                                        <div className={styles.featureItem}>
                                            <div className={styles.iconBox}><IconPackage size={20} /></div>
                                            <span>Asset Tracker</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.benefitsWrapper}>
                                <h3>What you&apos;ll get from the demo:</h3>
                                <ul className={styles.benefitsList}>
                                    {(t.raw('benefits') as string[]).map((benefit: string, i: number) => (
                                        <li key={i} className={styles.benefitItem}>
                                            <IconCheckCircle size={20} className={styles.checkIcon} />
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className={styles.trustBanner}>
                                <div className={styles.trustItem}>
                                    <IconUsers size={24} className={styles.trustIcon} />
                                    <div>
                                        <strong>500+</strong>
                                        <span>Facilities Managed</span>
                                    </div>
                                </div>
                                <div className={styles.trustItem}>
                                    <IconShield size={24} className={styles.trustIcon} />
                                    <div>
                                        <strong>Enterprise</strong>
                                        <span>Grade Security</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Side - Enhanced */}
                        <div className={styles.formSide}>
                            <div className={styles.formContainer}>
                                <div className={styles.formHeader}>
                                    <h2>Request your demo</h2>
                                    <p>Fill out the form below and our experts will contact you shortly.</p>
                                </div>
                                <form className={styles.form} id="demo-request-form">
                                    <div className={styles.formRow}>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="demo-name">{t('name')}</label>
                                            <input className="form-input" type="text" id="demo-name" name="name" required placeholder="John Doe" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="demo-job">{t('jobTitle')}</label>
                                            <input className="form-input" type="text" id="demo-job" name="jobTitle" required placeholder="Facility Manager" />
                                        </div>
                                    </div>

                                    <div className={styles.formRow}>
                                        <div className="form-group">
                                            <label className="form-label" htmlFor="demo-company">{t('company')}</label>
                                            <input className="form-input" type="text" id="demo-company" name="company" required placeholder="Company LLC" />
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
                                                    <option value="" disabled hidden>Select Country</option>
                                                    <option value="UAE">United Arab Emirates</option>
                                                    <option value="Saudi Arabia">Saudi Arabia</option>
                                                    <option value="Qatar">Qatar</option>
                                                    <option value="Kuwait">Kuwait</option>
                                                    <option value="Bahrain">Bahrain</option>
                                                    <option value="Oman">Oman</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="demo-usecase">{t('useCase')}</label>
                                        <div className={styles.selectWrapper}>
                                            <select className={`form-input ${styles.select}`} id="demo-usecase" name="useCase" required defaultValue="">
                                                <option value="" disabled hidden>What are you looking to solve?</option>
                                                {(t.raw('useCaseOptions') as string[]).map((opt: string, i: number) => (
                                                    <option key={i} value={opt}>{opt}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <button type="submit" className={styles.submitBtn} id="demo-submit">
                                        {t('submit')} <IconCheckCircle size={18} />
                                    </button>
                                </form>

                                <div className={styles.formFooter}>
                                    <p>Need immediate assistance?</p>
                                    <a
                                        href="https://wa.me/971XXXXXXXXXX"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.whatsappBtn}
                                        id="demo-whatsapp"
                                    >
                                        <IconMessageCircle size={18} /> {t('whatsapp')}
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
