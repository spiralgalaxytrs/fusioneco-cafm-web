import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { IconMapPin, IconMail, IconPhone, IconMessageCircle } from '@/components/Icons';
import { PageHero } from '@/components/site';
import { buildMetadata } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import { useLocale } from 'next-intl';
import styles from './page.module.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const L = localizer(locale);
    return buildMetadata({
        path: '/contact',
        locale,
        title: L('Contact FusionEco | CAFM & Facility Management Platform'),
        description: L('Get in touch with the FusionEco team. Contact us for CAFM solutions, demos, partnerships, or support. Based in Dubai, serving UAE, Saudi Arabia, Qatar, and GCC.'),
    });
}

export default async function ContactPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return <ContactClient locale={locale} />;
}

function ContactClient({ locale }: { locale: string }) {
    const L = localizer(useLocale());
    const t = useTranslations('contact');

    return (
        <div className={styles.contactPage}>
            <PageHero
                locale={locale}
                crumbs={[{ name: L('Home'), path: '/' }, { name: L('Contact'), path: '/contact' }]}
                eyebrow={L('Contact the FusionEco team')}
                title={t('title')}
                lead={t('subtitle')}
                chips={['CAFM solutions', 'Demos', 'Partnerships', 'Support'].map((c) => L(c))}
            />

            <section className={`section section-light ${styles.contactSection}`}>
                <div className="container">
                    <div className={styles.contactGrid}>
                        {/* Form */}
                        <div className={styles.formCard} data-anim="slide-start">
                            <h2 className={styles.formTitle}>{t('formTitle')}</h2>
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
                                <button type="submit" className={`btn btn-primary btn-lg ${styles.submitBtn}`} id="contact-submit">
                                    {t('submit')}
                                </button>
                            </form>
                        </div>

                        {/* Info */}
                        <div className={styles.infoSide}>
                            <h2 className={styles.infoTitle} data-anim="fade-up">{t('info')}</h2>
                            <div className={styles.infoCards} data-anim-stagger="slide">
                                <div className={styles.infoCard}>
                                    <span className={`icon-tile ${styles.infoIcon}`} aria-hidden="true"><IconMapPin size={24} /></span>
                                    <div className={styles.infoBody}>
                                        <h3 className={styles.infoLabel}>{t('address')}</h3>
                                    </div>
                                </div>
                                <div className={styles.infoCard}>
                                    <span className={`icon-tile ${styles.infoIcon}`} aria-hidden="true"><IconMail size={24} /></span>
                                    <div className={styles.infoBody}>
                                        <h3 className={styles.infoLabel}>{t('emailLabel')}</h3>
                                        <p>info@fusionaitechnologies.com</p>
                                    </div>
                                </div>
                                <a className={styles.infoCard} href="tel:+919791597993">
                                    <span className={`icon-tile ${styles.infoIcon}`} aria-hidden="true"><IconPhone size={24} /></span>
                                    <div className={styles.infoBody}>
                                        <h3 className={styles.infoLabel}>{t('phoneLabel')}</h3>
                                        <p>+91-9791597993</p>
                                    </div>
                                </a>
                                <a className={styles.infoCard} href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer">
                                    <span className={`icon-tile ${styles.infoIcon}`} aria-hidden="true"><IconMessageCircle size={24} /></span>
                                    <div className={styles.infoBody}>
                                        <h3 className={styles.infoLabel}>{t('whatsappLabel')}</h3>
                                        <p>+91-9791597993</p>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
