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
                {/* Main Footer */}
                <div className={styles.footerGrid}>
                    {/* Brand Column */}
                    <div className={styles.brandCol}>
                        <Link href="/" className={styles.logo}>
                            <span className={styles.logoIcon}><IconHexagon size={18} /></span>
                            <span className={styles.logoText}>Fusion<span className={styles.logoAccent}>Eco</span></span>
                        </Link>
                        <p className={styles.desc}>{t('description')}</p>
                        <div className={styles.badges}>
                            <span className={styles.badge}>ISO Certified</span>
                            <span className={styles.badge}>LEED Compatible</span>
                            <span className={styles.badge}>Vision 2030</span>
                        </div>
                    </div>

                    {/* Solutions Column */}
                    <div className={styles.linkCol}>
                        <h4 className={styles.colTitle}>{tNav('solutions')}</h4>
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
                    </div>

                    {/* Industries Column */}
                    <div className={styles.linkCol}>
                        <h4 className={styles.colTitle}>{tNav('industries')}</h4>
                        <ul className={styles.linkList}>
                            <li><Link href="/industries/commercial-real-estate">{tIndustries('realEstate')}</Link></li>
                            <li><Link href="/industries/shopping-malls">{tIndustries('malls')}</Link></li>
                            <li><Link href="/industries/hospitals-healthcare">{tIndustries('healthcare')}</Link></li>
                            <li><Link href="/industries/hotels-hospitality">{tIndustries('hospitality')}</Link></li>
                            <li><Link href="/industries/government-facilities">{tIndustries('government')}</Link></li>
                            <li><Link href="/industries/fm-companies">{tIndustries('fmCompanies')}</Link></li>
                        </ul>
                    </div>

                    {/* Resources Column */}
                    <div className={styles.linkCol}>
                        <h4 className={styles.colTitle}>Resources</h4>
                        <ul className={styles.linkList}>
                            <li><Link href="/blog">Blog & Insights</Link></li>
                            <li><Link href="/case-studies">Case Studies</Link></li>
                            <li><Link href="/guides">CAFM Guides</Link></li>
                            <li><Link href="/help">Help Center</Link></li>
                            <li><Link href="/api">Developer API</Link></li>
                            <li><Link href="/system-status">System Status</Link></li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div className={styles.linkCol}>
                        <h4 className={styles.colTitle}>{t('company')}</h4>
                        <ul className={styles.linkList}>
                            <li><Link href="/about">{tNav('about')}</Link></li>
                            <li><Link href="/careers">Careers</Link></li>
                            <li><Link href="/partners">Partner Program</Link></li>
                            <li><Link href="/pricing">{tNav('pricing')}</Link></li>
                            <li><Link href="/book-demo">{tNav('bookDemo')}</Link></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className={styles.linkCol}>
                        <h4 className={styles.colTitle}>Contact Us</h4>
                        <ul className={styles.linkList}>
                            <li><a href="tel:+971501234567">🇦🇪 UAE: +971 50 123 4567</a></li>
                            <li><a href="tel:+966501234567">🇸🇦 KSA: +966 50 123 4567</a></li>
                            <li><a href="mailto:sales@fusioneco.com">sales@fusioneco.com</a></li>
                            <li><a href="mailto:support@fusioneco.com">support@fusioneco.com</a></li>
                            <li style={{ marginTop: '0.5rem' }}>
                                <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', fontWeight: 600 }}>
                                    WhatsApp Sales
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className={styles.divider} />

                {/* Bottom Bar */}
                <div className={styles.bottomBar}>
                    <p className={styles.copyright}>
                        © {currentYear} FusionEco by Fusion AI Technologies. {t('rights')}
                    </p>
                    <div className={styles.legalLinks}>
                        <Link href="/privacy">{t('privacy')}</Link>
                        <Link href="/terms">{t('terms')}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
