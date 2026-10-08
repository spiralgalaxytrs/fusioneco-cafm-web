import type { MetadataRoute } from 'next';
import { getAllSolutionSlugs } from '@/data/solutions';
import { getAllIndustrySlugs } from '@/data/industries';
import { getAllLocationSlugs } from '@/data/locations';
import { blogPosts } from '@/data/blog-posts';
import { absoluteUrl } from '@/lib/seo';

type Entry = { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; lastModified?: string };

/** /sitemap.xml — every indexable page in English and Arabic, with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
    const entries: Entry[] = [
        { path: '/', priority: 1, changeFrequency: 'weekly' },
        { path: '/solutions', priority: 0.9, changeFrequency: 'weekly' },
        { path: '/industries', priority: 0.9, changeFrequency: 'weekly' },
        { path: '/book-demo', priority: 0.9, changeFrequency: 'monthly' },
        { path: '/pricing', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
        { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
        { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
        ...getAllSolutionSlugs().map((s) => ({ path: `/solutions/${s}`, priority: 0.85, changeFrequency: 'monthly' as const })),
        ...getAllIndustrySlugs().map((s) => ({ path: `/industries/${s}`, priority: 0.8, changeFrequency: 'monthly' as const })),
        ...getAllLocationSlugs().map((s) => ({ path: `/${s}`, priority: 0.7, changeFrequency: 'monthly' as const })),
        ...blogPosts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, changeFrequency: 'yearly' as const, lastModified: p.publishDate })),
    ];

    return entries.flatMap((e) =>
        (['en', 'ar'] as const).map((locale) => ({
            url: absoluteUrl(e.path, locale),
            lastModified: e.lastModified ? new Date(e.lastModified) : undefined,
            changeFrequency: e.changeFrequency,
            priority: locale === 'en' ? e.priority : Math.round(e.priority * 0.9 * 100) / 100,
            alternates: { languages: { en: absoluteUrl(e.path, 'en'), ar: absoluteUrl(e.path, 'ar') } },
        })),
    );
}
