import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Inter, Noto_Sans_Arabic } from 'next/font/google';
import { routing } from '@/i18n/routing';
import { localeDirection } from '@/i18n/config';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LeadChat from '@/components/LeadChat';
import ScrollAnimations from '@/components/ScrollAnimations';
import type { Locale } from '@/i18n/config';
import { SITE_URL } from '@/lib/seo';

// One typeface across the site: Inter (variable, so every weight is one file).
const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const notoArabic = Noto_Sans_Arabic({
    subsets: ['arabic'],
    variable: '--font-arabic',
    display: 'swap',
    weight: ['400', '500', '600', '700'],
});

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (!routing.locales.includes(locale as any)) {
        notFound();
    }

    setRequestLocale(locale);
    const messages = await getMessages();
    const dir = localeDirection[locale as Locale] || 'ltr';

    // Organization + WebSite + SoftwareApplication JSON-LD. Only facts stated on the site —
    // no ratings, prices or contact numbers that are not real.
    const organizationSchema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'FusionEco',
        legalName: 'Fusion AI Technologies',
        url: SITE_URL,
        logo: `${SITE_URL}/fusion-eco.png`,
        description: 'Enterprise CAFM and IoT facility management platform for the Middle East',
        email: 'info@fusionaitechnologies.com',
        areaServed: ['AE', 'SA', 'QA', 'KW', 'BH', 'OM'],
        sameAs: ['https://linkedin.com/company/fusioneco'],
    };

    const websiteSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'FusionEco',
        url: SITE_URL,
        inLanguage: ['en', 'ar'],
        publisher: { '@id': `${SITE_URL}/#organization` },
    };

    const softwareSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'FusionEco CAFM Platform',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Computer-aided facility management (CAFM)',
        operatingSystem: 'Web',
        url: SITE_URL,
        publisher: { '@id': `${SITE_URL}/#organization` },
        // description: 'CAFM and smart building platform with five connected parts: facility utilities (BMS), facility management, 3D digital twin, asset tagging and construction-to-operations handover.',
        description: 'CAFM and smart building platform with connected parts: facility utilities (BMS), facility management and asset tagging.',
        featureList: [
            'Live BMS readings for energy, water, HVAC, fire, security and indoor air',
            'Asset register and Asset 360',
            'Service requests, work orders and preventive maintenance',
            'Permit to work and isolation register',
            'Inventory, purchasing and invoices',
            // '3D digital twin from BIM models',
            'Asset-to-device tagging',
            // 'Construction-to-operations handover with readiness scoring',
        ],
    };

    return (
        <html lang={locale} dir={dir}>
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema, softwareSchema]) }}
                />
            </head>
            <body className={`${inter.variable} ${notoArabic.variable}`} suppressHydrationWarning>
                <NextIntlClientProvider messages={messages}>
                    <a href="#main-content" className="skip-link">
                        {locale === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}
                    </a>
                    <Header />
                    <main id="main-content" tabIndex={-1}>{children}</main>
                    <Footer />
                    <LeadChat />
                    <ScrollAnimations />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
