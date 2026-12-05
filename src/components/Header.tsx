'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import { useState, useEffect, useRef } from 'react';
import {
    IconHexagon, IconChevronDown, IconBuilding, IconWrench,
    IconZap, IconPackage, IconUsers, IconCamera, IconCpu,
    IconShoppingBag, IconHeart, IconHotel, IconLandmark, IconSettings, IconVault, IconHome, IconGraduationCap,
    IconGlobe, IconBox, IconSparkles, IconFileCheck, IconShoppingCart,
    IconHardHat, IconKey
} from './Icons';
import ScrollProgress from './ScrollProgress';
import styles from './Header.module.css';

export default function Header() {
    const t = useTranslations('nav');
    const tc = useTranslations('chrome');
    const tSolutions = useTranslations('solutions');
    const tIndustries = useTranslations('industries');
    const locale = useLocale();
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setActiveDropdown(null);
                setMobileOpen(false);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActiveDropdown(null);
    };

    const handleMouseEnter = (key: string) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setActiveDropdown(key);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
    };

    const switchLocale = locale === 'en' ? 'ar' : 'en';

    const solutionLinks = [
        { href: '/solutions/cafm-software', label: tSolutions('cafm'), icon: <IconBuilding size={20} />, desc: tc('desc_cafm') },
        // { href: '/solutions/preventive-maintenance', label: tSolutions('maintenance'), icon: <IconWrench size={20} />, desc: tc('desc_maintenance') },
        { href: '/solutions/iot-energy-management', label: tSolutions('energy'), icon: <IconZap size={20} />, desc: tc('desc_energy') },
        { href: '/solutions/asset-management', label: tSolutions('asset'), icon: <IconPackage size={20} />, desc: tc('desc_asset') },
        { href: '/solutions/vendor-management', label: tSolutions('vendor'), icon: <IconUsers size={20} />, desc: tc('desc_vendor') },
        // { href: '/solutions/camera-health-monitoring', label: tSolutions('camera'), icon: <IconCamera size={20} />, desc: tc('desc_camera') },
        { href: '/solutions/smart-building-management', label: tSolutions('smartBuilding'), icon: <IconCpu size={20} />, desc: tc('desc_smartBuilding') },
        // { href: '/solutions/digital-twin', label: tSolutions('digitalTwin'), icon: <IconBox size={20} />, desc: tc('desc_digitalTwin') },
        { href: '/solutions/ai-agents', label: tSolutions('ai'), icon: <IconSparkles size={20} />, desc: tc('desc_ai') },
        // { href: '/solutions/permit-to-work', label: tSolutions('ptw'), icon: <IconFileCheck size={20} />, desc: tc('desc_ptw') },
        // { href: '/solutions/procurement-management', label: tSolutions('procurement'), icon: <IconShoppingCart size={20} />, desc: tc('desc_procurement') },
        // { href: '/solutions/construction-to-operations', label: tSolutions('c2o'), icon: <IconHardHat size={20} />, desc: tc('desc_c2o') },
        // { href: '/solutions/access-control', label: tSolutions('accessControl'), icon: <IconKey size={20} />, desc: tc('desc_accessControl') },
    ];

    const industryLinks = [
        { href: '/industries/commercial-real-estate', label: tIndustries('realEstate'), icon: <IconBuilding size={18} /> },
        { href: '/industries/shopping-malls', label: tIndustries('malls'), icon: <IconShoppingBag size={18} /> },
        { href: '/industries/hospitals-healthcare', label: tIndustries('healthcare'), icon: <IconHeart size={18} /> },
        { href: '/industries/hotels-hospitality', label: tIndustries('hospitality'), icon: <IconHotel size={18} /> },
        { href: '/industries/government-facilities', label: tIndustries('government'), icon: <IconLandmark size={18} /> },
        { href: '/industries/fm-companies', label: tIndustries('fmCompanies'), icon: <IconSettings size={18} /> },
        { href: '/industries/banks', label: tIndustries('banks'), icon: <IconVault size={18} /> },
        { href: '/industries/residential-communities', label: tIndustries('residential'), icon: <IconHome size={18} /> },
        { href: '/industries/educational-institutions', label: tIndustries('education'), icon: <IconGraduationCap size={18} /> },
    ];

    return (
        <header className={`${styles.header} ${isScrolled || mobileOpen ? styles.scrolled : ''}`}>
            <div className={`container ${styles.headerInner}`}>
                {/* Logo */}
                <Link href="/" className={styles.logo} aria-label={tc('home')}>
                    <span className={styles.logoIcon}><IconHexagon size={22} /></span>
                    <span className={styles.logoText}>Fusion<span className={styles.logoAccent}>Eco</span></span>
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.nav} id="main-nav" aria-label={tc('mainNav')}>
                    {/* Solutions Mega-Dropdown */}
                    <div
                        className={styles.navItem}
                        onMouseEnter={() => handleMouseEnter('solutions')}
                        onMouseLeave={handleMouseLeave}
                        onBlur={handleBlur}
                    >
                        <button className={`${styles.navLink} ${activeDropdown === 'solutions' ? styles.navLinkActive : ''} ${pathname?.startsWith('/solutions') ? styles.active : ''}`} aria-expanded={activeDropdown === 'solutions'} aria-haspopup="true" aria-controls="solutions-menu" onClick={() => setActiveDropdown(activeDropdown === 'solutions' ? null : 'solutions')}>
                            {t('solutions')}
                            <IconChevronDown className={`${styles.chevron} ${activeDropdown === 'solutions' ? styles.chevronOpen : ''}`} />
                        </button>
                        <div id="solutions-menu" className={`${styles.megaDropdown} ${styles.solutionsDropdown} ${activeDropdown === 'solutions' ? styles.megaDropdownVisible : ''}`}>
                            <div className={styles.megaHeader}>
                                <span className={styles.megaLabel}>{tc('platform')}</span>
                                <Link href="/solutions" className={styles.megaViewAll} onClick={() => setActiveDropdown(null)}>
                                    {tc('viewAllSolutions')}
                                </Link>
                            </div>
                            <div className={`${styles.megaGrid} ${styles.megaGridTwoCol}`}>
                                {solutionLinks.map((link) => (
                                    <Link key={link.href} href={link.href} className={styles.megaLink} onClick={() => setActiveDropdown(null)}>
                                        <span className={styles.megaLinkIcon}>{link.icon}</span>
                                        <div className={styles.megaLinkContent}>
                                            <span className={styles.megaLinkTitle}>{link.label}</span>
                                            <span className={styles.megaLinkDesc}>{link.desc}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Industries Dropdown */}
                    <div
                        className={styles.navItem}
                        onMouseEnter={() => handleMouseEnter('industries')}
                        onMouseLeave={handleMouseLeave}
                        onBlur={handleBlur}
                    >
                        <button className={`${styles.navLink} ${activeDropdown === 'industries' ? styles.navLinkActive : ''} ${pathname?.startsWith('/industries') ? styles.active : ''}`} aria-expanded={activeDropdown === 'industries'} aria-haspopup="true" aria-controls="industries-menu" onClick={() => setActiveDropdown(activeDropdown === 'industries' ? null : 'industries')}>
                            {t('industries')}
                            <IconChevronDown className={`${styles.chevron} ${activeDropdown === 'industries' ? styles.chevronOpen : ''}`} />
                        </button>
                        <div id="industries-menu" className={`${styles.megaDropdown} ${styles.industriesDropdown} ${activeDropdown === 'industries' ? styles.megaDropdownVisible : ''}`}>
                            <div className={styles.megaHeader}>
                                <span className={styles.megaLabel}>{t('industries')}</span>
                                <Link href="/industries" className={styles.megaViewAll} onClick={() => setActiveDropdown(null)}>
                                    {tc('viewAllIndustries')}
                                </Link>
                            </div>
                            <div className={styles.industryGrid}>
                                {industryLinks.map((link) => (
                                    <Link key={link.href} href={link.href} className={styles.industryLink} onClick={() => setActiveDropdown(null)}>
                                        <span className={styles.industryIcon}>{link.icon}</span>
                                        <span className={styles.industryLinkText}>{link.label}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* 
                    <Link href="/pricing" className={`${styles.navLink} ${pathname === '/pricing' ? styles.active : ''}`} aria-current={pathname === '/pricing' ? 'page' : undefined}>
                        {t('pricing')}
                    </Link> */}

                    <Link href="/blog" className={`${styles.navLink} ${pathname?.startsWith('/blog') ? styles.active : ''}`} aria-current={pathname?.startsWith('/blog') ? 'page' : undefined}>
                        {t('blog')}
                    </Link>

                    <Link href="/about" className={`${styles.navLink} ${pathname === '/about' ? styles.active : ''}`} aria-current={pathname === '/about' ? 'page' : undefined}>
                        {t('about')}
                    </Link>

                    <Link href="/contact" className={`${styles.navLink} ${pathname === '/contact' ? styles.active : ''}`} aria-current={pathname === '/contact' ? 'page' : undefined}>
                        {t('contact')}
                    </Link>
                </nav>

                {/* Actions */}
                <div className={styles.actions}>
                    <Link href={pathname || '/'} locale={switchLocale} className={styles.langSwitch} aria-label={locale === 'en' ? tc('switchToArabic') : tc('switchToEnglish')}>
                        <IconGlobe size={16} />
                        <span>{locale === 'en' ? 'عربي' : 'EN'}</span>
                    </Link>
                    <Link href="/book-demo" className={`${styles.demoBtn}`} id="header-cta">
                        <span className={styles.demoPulse} />
                        {t('bookDemo')}
                    </Link>
                    <button
                        className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ''}`}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label={mobileOpen ? tc('closeMenu') : tc('openMenu')}
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-menu"
                        id="mobile-menu-toggle"
                    >
                        <span className={styles.hamburgerLine} />
                        <span className={styles.hamburgerLine} />
                        <span className={styles.hamburgerLine} />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`} id="mobile-menu" aria-hidden={!mobileOpen} inert={!mobileOpen}>
                <nav className={`container ${styles.mobileNav}`} aria-label={tc('mobileNav')}>
                    <div className={styles.mobileSection}>
                        <Link href="/solutions" className={styles.mobileSectionTitle} onClick={() => setMobileOpen(false)}>{t('solutions')} →</Link>
                        {solutionLinks.map((link) => (
                            <Link key={link.href} href={link.href} className={styles.mobileLink} onClick={() => setMobileOpen(false)}>
                                <span className={styles.mobileLinkIcon}>{link.icon}</span>
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <div className={styles.mobileSection}>
                        <Link href="/industries" className={styles.mobileSectionTitle} onClick={() => setMobileOpen(false)}>{t('industries')} →</Link>
                        {industryLinks.map((link) => (
                            <Link key={link.href} href={link.href} className={styles.mobileLink} onClick={() => setMobileOpen(false)}>
                                <span className={styles.mobileLinkIcon}>{link.icon}</span>
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <div className={styles.mobileDivider} />
                    {/* <Link href="/pricing" className={styles.mobilePrimaryLink} onClick={() => setMobileOpen(false)}>{t('pricing')}</Link> */}
                    <Link href="/blog" className={styles.mobilePrimaryLink} onClick={() => setMobileOpen(false)}>{t('blog')}</Link>
                    <Link href="/about" className={styles.mobilePrimaryLink} onClick={() => setMobileOpen(false)}>{t('about')}</Link>
                    <Link href="/contact" className={styles.mobilePrimaryLink} onClick={() => setMobileOpen(false)}>{t('contact')}</Link>
                    <Link href={pathname || '/'} locale={switchLocale} className={styles.mobileLangLink} onClick={() => setMobileOpen(false)}>
                        <IconGlobe size={16} />
                        {locale === 'en' ? 'عربي' : 'English'}
                    </Link>
                    <div className={styles.mobileDivider} />
                    <Link href="/book-demo" className={styles.mobileDemoBtn} onClick={() => setMobileOpen(false)}>
                        {t('bookDemo')}
                    </Link>
                </nav>
            </div>
            <ScrollProgress />
        </header>
    );
}
