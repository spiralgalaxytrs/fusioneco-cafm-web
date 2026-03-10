import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { IconMapPin, IconMail, IconPhone, IconMessageCircle } from '@/components/Icons';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'Contact FusionEco | CAFM & Facility Management Platform',
    description: 'Get in touch with the FusionEco team. Contact us for CAFM solutions, demos, partnerships, or support. Based in Dubai, serving UAE, Saudi Arabia, Qatar, and GCC.',
};

type Props = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return <ContactClient />;
}

function ContactClient() {
    const t = useTranslations('contact');

    return (
        <div className={styles.contactPage}>
            <section className={styles.contactHero}>
                <div className={styles.heroBg} />
                <div className={`container ${styles.heroContent}`}>
                    <h1>{t('title')}</h1>
                    <p className={styles.heroSubtitle}>{t('subtitle')}</p>
                </div>
            </section>

            <section className={`section`}>
                <div className="container">
                    <div className={styles.contactGrid}>
                        {/* Form */}
                        <div className={styles.formCard}>
                            <h2>{t('formTitle')}</h2>
                            <form className={styles.form} id="contact-form">
                                <div className="form-group">
                                    <label className="form-label" htmlFor="contact-name">{t('name')}</label>
                                    <input className="form-input" type="text" id="contact-name" name="name" required />
                                </div>
                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="contact-email">{t('email')}</label>
                                        <input className="form-input" type="email" id="contact-email" name="email" required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="contact-phone">{t('phone')}</label>
                                        <input className="form-input" type="tel" id="contact-phone" name="phone" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="contact-message">{t('message')}</label>
                                    <textarea className="form-input" id="contact-message" name="message" rows={5} required />
                                </div>
                                <button type="submit" className="btn btn-primary btn-lg" id="contact-submit">
                                    {t('submit')}
                                </button>
                            </form>
                        </div>

                        {/* Info */}
                        <div className={styles.infoSide}>
                            <h2>{t('info')}</h2>
                            <div className={styles.infoCards}>
                                <div className={styles.infoCard}>
                                    <span className={styles.infoIcon}><IconMapPin size={24} /></span>
                                    <div>
                                        <h4>{t('address')}</h4>
                                    </div>
                                </div>
                                <div className={styles.infoCard}>
                                    <span className={styles.infoIcon}><IconMail size={24} /></span>
                                    <div>
                                        <h4>{t('emailLabel')}</h4>
                                        <p>info@fusionaitechnologies.com</p>
                                    </div>
                                </div>
                                <div className={styles.infoCard}>
                                    <span className={styles.infoIcon}><IconPhone size={24} /></span>
                                    <div>
                                        <h4>{t('phoneLabel')}</h4>
                                        <p>+971-XX-XXXXXXX</p>
                                    </div>
                                </div>
                                <div className={styles.infoCard}>
                                    <span className={styles.infoIcon}><IconMessageCircle size={24} /></span>
                                    <div>
                                        <h4>{t('whatsappLabel')}</h4>
                                        <p>+971-XX-XXXXXXX</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
