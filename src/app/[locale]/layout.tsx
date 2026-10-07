import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Plus_Jakarta_Sans, Outfit, Noto_Sans_Arabic } from 'next/font/google';
import { routing } from '@/i18n/routing';
import { localeDirection } from '@/i18n/config';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LeadChat from '@/components/LeadChat';
import ScrollAnimations from '@/components/ScrollAnimations';
import type { Locale } from '@/i18n/config';

const jakarta = Plus_Jakarta_Sans({
    subsets: ['latin'],
    variable: '--font-body',
    display: 'swap',
    weight: ['400', '500', '600', '700', '800'],
});

const outfit = Outfit({
    subsets: ['latin'],
    variable: '--font-heading',
    display: 'swap',
    weight: ['400', '500', '600', '700', '800', '900'],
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

    // Organization JSON-LD Schema
    const organizationSchema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'FusionEco',
        legalName: 'Fusion AI Technologies',
        url: 'https://fusionaitechnologies.com',
        logo: 'https://fusionaitechnologies.com/logo.png',
        description: 'Enterprise CAFM and IoT facility management platform for the Middle East',
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+971-XX-XXXXXXX',
            contactType: 'sales',
            availableLanguage: ['English', 'Arabic'],
        },
        areaServed: ['AE', 'SA', 'QA', 'KW', 'BH', 'OM'],
        sameAs: [
            'https://linkedin.com/company/fusioneco',
        ],
    };

    // SoftwareApplication Schema
    const softwareSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'FusionEco CAFM Software',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        offers: {
            '@type': 'Offer',
            priceCurrency: 'AED',
            availability: 'https://schema.org/InStock',
        },
        description: 'Enterprise CAFM and IoT facility management platform for the Middle East — preventive maintenance, asset management, energy monitoring, vendor management.',
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            reviewCount: '47',
        },
    };

    return (
        <html lang={locale} dir={dir}>
            <head>
                <link rel="alternate" hrefLang="en" href="https://fusionaitechnologies.com/" />
                <link rel="alternate" hrefLang="ar" href="https://fusionaitechnologies.com/ar/" />
                <link rel="alternate" hrefLang="x-default" href="https://fusionaitechnologies.com/" />
                <meta name="geo.region" content="AE" />
                <meta name="geo.placename" content="Dubai, UAE" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
                />
            </head>
            <body className={`${jakarta.variable} ${outfit.variable} ${notoArabic.variable}`}>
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
