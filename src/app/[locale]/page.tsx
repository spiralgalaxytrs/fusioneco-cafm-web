import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';
import { HOMEPAGE_KEYWORDS } from '@/data/seo-keywords';

export const metadata: Metadata = {
    title: 'FusionEco — #1 CAFM Software for UAE, KSA & GCC | Facility Management Platform',
    description: 'FusionEco CAFM software automates preventive maintenance, asset tracking, IoT energy monitoring, vendor management & smart building operations for enterprise facilities in UAE, Saudi Arabia, Qatar, Kuwait, Bahrain & Oman. Book a free demo.',
    keywords: HOMEPAGE_KEYWORDS,
    openGraph: {
        title: 'FusionEco — #1 CAFM Software for UAE, KSA & GCC',
        description: 'Enterprise CAFM and IoT facility management platform. PPM scheduling, asset tracking, energy monitoring, vendor management. Serving UAE, KSA, Qatar, Kuwait, Bahrain, Oman.',
    },
};

type Props = {
    params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return <HomePageClient />;
}
