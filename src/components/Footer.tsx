'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { IconHexagon } from './Icons';
import styles from './Footer.module.css';

export default function Footer() {
    const t = useTranslations('footer');
    const tNav = useTranslations('nav');
    const tSolutions = useTranslations('solutions');
    const tIndustries = useTranslations('industries');

    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer} id="site-footer">
            <div className={`container`}>
                {/* Brand + contact */}
                <div className={styles.brandRow}>
                    <div className={styles.brandCol} data-anim="slide-start">
                        <Link href="/" className={styles.logo} aria-label="FusionEco home">
                            <span className={styles.logoIcon}><IconHexagon size={18} /></span>
                            <span className={styles.logoText}>Fusion<span className={styles.logoAccent}>Eco</span></span>
                        </Link>
                        <p className={styles.desc}>{t('description')}</p>
                        <div className={styles.badges} data-anim-stagger="pop">
                            <span className={styles.badge}>ISO Certified</span>
                            <span className={styles.badge}>LEED Compatible</span>
                            <span className={styles.badge}>Vision 2030</span>
                        </div>
                    </div>
                    <div data-anim="slide-end">
                        <nav className={`${styles.linkCol} ${styles.contactCol}`} aria-label={'Contact Us'}>
                            <h2 className={styles.colTitle}>Contact Us</h2>
                            <ul className={styles.linkList}>
                                <li><a href="tel:+971501234567">🇦🇪 UAE: +971 50 123 4567</a></li>
                                <li><a href="tel:+966501234567">🇸🇦 KSA: +966 50 123 4567</a></li>
                                <li><a href="mailto:sales@fusioneco.com">sales@fusioneco.com</a></li>
                                <li><a href="mailto:support@fusioneco.com">support@fusioneco.com</a></li>
                                <li>
                                    <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer" className={styles.whatsappLink}>
                                        WhatsApp Sales
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>

                {/* Link columns */}
                <div className={styles.footerGrid} data-anim-stagger="rise">
                    <nav className={`${styles.linkCol} ${styles.linkColWide}`} aria-label={tNav('solutions')}>
                        <h2 className={styles.colTitle}>{tNav('solutions')}</h2>
                        <ul className={styles.linkList}>
                            <li><Link href="/solutions/cafm-software">{tSolutions('cafm')}</Link></li>
                            <li><Link href="/solutions/preventive-maintenance">{tSolutions('maintenance')}</Link></li>
                            <li><Link href="/solutions/iot-energy-management">{tSolutions('energy')}</Link></li>
                            <li><Link href="/solutions/asset-management">{tSolutions('asset')}</Link></li>
                            <li><Link href="/solutions/vendor-management">{tSolutions('vendor')}</Link></li>
                            <li><Link href="/solutions/camera-health-monitoring">{tSolutions('camera')}</Link></li>
                            <li><Link href="/solutions/smart-building-management">{tSolutions('smartBuilding')}</Link></li>
                            <li><Link href="/solutions/digital-twin">{tSolutions('digitalTwin')}</Link></li>
                            <li><Link href="/solutions/ai-agents">{tSolutions('ai')}</Link></li>
                            <li><Link href="/solutions/permit-to-work">{tSolutions('ptw')}</Link></li>
                            <li><Link href="/solutions/procurement-management">{tSolutions('procurement')}</Link></li>
                            <li><Link href="/solutions/construction-to-operations">{tSolutions('c2o')}</Link></li>
                            <li><Link href="/solutions/access-control">{tSolutions('accessControl')}</Link></li>
                        </ul>
                    </nav>

                    <nav className={styles.linkCol} aria-label={tNav('industries')}>
                        <h2 className={styles.colTitle}>{tNav('industries')}</h2>
                        <ul className={styles.linkList}>
                            <li><Link href="/industries/commercial-real-estate">{tIndustries('realEstate')}</Link></li>
                            <li><Link href="/industries/shopping-malls">{tIndustries('malls')}</Link></li>
                            <li><Link href="/industries/hospitals-healthcare">{tIndustries('healthcare')}</Link></li>
                            <li><Link href="/industries/hotels-hospitality">{tIndustries('hospitality')}</Link></li>
                            <li><Link href="/industries/government-facilities">{tIndustries('government')}</Link></li>
                            <li><Link href="/industries/fm-companies">{tIndustries('fmCompanies')}</Link></li>
                        </ul>
                    </nav>

                    <nav className={styles.linkCol} aria-label={'Resources'}>
                        <h2 className={styles.colTitle}>Resources</h2>
                        <ul className={styles.linkList}>
                            <li><Link href="/blog">Blog & Insights</Link></li>
                            <li><Link href="/case-studies">Case Studies</Link></li>
                            <li><Link href="/guides">CAFM Guides</Link></li>
                            <li><Link href="/help">Help Center</Link></li>
                            <li><Link href="/api">Developer API</Link></li>
                            <li><Link href="/system-status">System Status</Link></li>
                        </ul>
                    </nav>

                    <nav className={styles.linkCol} aria-label={t('company')}>
                        <h2 className={styles.colTitle}>{t('company')}</h2>
                        <ul className={styles.linkList}>
                            <li><Link href="/about">{tNav('about')}</Link></li>
                            <li><Link href="/careers">Careers</Link></li>
                            <li><Link href="/partners">Partner Program</Link></li>
                            <li><Link href="/pricing">{tNav('pricing')}</Link></li>
                            <li><Link href="/book-demo">{tNav('bookDemo')}</Link></li>
                        </ul>
                    </nav>
                </div>

                {/* Wordmark */}
                <div className={styles.wordmark} aria-hidden="true" data-anim="fade-up">
                    Fusion<span>Eco</span>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottomBar} data-anim="fade-in">
                    <p className={styles.copyright}>
                        © {currentYear} FusionEco by Fusion AI Technologies. {t('rights')}
                    </p>
                    <nav className={styles.legalLinks} aria-label={t('legal')}>
                        <Link href="/privacy">{t('privacy')}</Link>
                        <Link href="/terms">{t('terms')}</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
