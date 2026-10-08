import type { Metadata } from 'next';

export const SITE_URL = 'https://fusionaitechnologies.com';
export const SITE_NAME = 'FusionEco';
export const OG_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'FusionEco estate dashboard — CAFM and smart building platform' };

/** Locale-aware path: English is unprefixed (localePrefix "as-needed"). */
export function localePath(path: string, locale: string): string {
    const clean = path === '/' ? '' : path;
    return locale === 'en' ? clean || '/' : `/${locale}${clean}`;
}

export function absoluteUrl(path: string, locale = 'en'): string {
    const p = localePath(path, locale);
    return `${SITE_URL}${p === '/' ? '' : p}`;
}

type PageMeta = {
    /** Path without locale prefix, e.g. "/solutions/cafm-software". */
    path: string;
    locale: string;
    /** Full <title>; not passed through the layout template. */
    title: string;
    description: string;
    keywords?: string[];
    image?: { url: string; width: number; height: number; alt: string };
    type?: 'website' | 'article';
    noindex?: boolean;
};

/** Unique title, description, canonical, hreflang alternates, Open Graph and Twitter for one page. */
export function buildMetadata({ path, locale, title, description, keywords, image = OG_IMAGE, type = 'website', noindex }: PageMeta): Metadata {
    const url = absoluteUrl(path, locale);
    return {
        title: { absolute: title },
        description,
        keywords,
        alternates: {
            canonical: url,
            languages: {
                en: absoluteUrl(path, 'en'),
                ar: absoluteUrl(path, 'ar'),
                'x-default': absoluteUrl(path, 'en'),
            },
        },
        openGraph: {
            type,
            url,
            siteName: SITE_NAME,
            title,
            description,
            locale: locale === 'ar' ? 'ar_AE' : 'en_AE',
            alternateLocale: locale === 'ar' ? 'en_AE' : 'ar_AE',
            images: [image],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [image.url],
        },
        robots: noindex ? { index: false, follow: true } : undefined,
    };
}

export function breadcrumbSchema(items: { name: string; path: string }[], locale: string) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((it, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: it.name,
            item: absoluteUrl(it.path, locale),
        })),
    };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };
}
