import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { Link } from '@/i18n/routing';
import { blogPosts } from '@/data/blog-posts';
import { IconArrowRight } from '@/components/Icons';
import { CORE_CAFM_KEYWORDS } from '@/data/seo-keywords';
import { PageHero, CtaBand } from '@/components/site';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import styles from './page.module.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return buildMetadata({
        path: '/blog',
        locale,
        title: 'CAFM Blog — Facility Management Insights, Guides & Case Studies | FusionEco',
        description: 'Expert insights on CAFM software, preventive maintenance, IoT energy management, and smart building operations for facility managers in UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman and GCC.',
        keywords: [...CORE_CAFM_KEYWORDS, 'cafm blog', 'facility management blog', 'cafm software guide', 'preventive maintenance guide', 'smart building insights', 'facility management UAE blog', 'FM industry news', 'cafm case studies', 'facility management tips', 'CAFM best practices'],
    });
}

const categoryLabels: Record<string, string> = {
    guide: 'Guide',
    'case-study': 'Case Study',
    comparison: 'Comparison',
    industry: 'Industry',
};

const categoryColors: Record<string, string> = {
    guide: '#0d9488',
    'case-study': '#f59e0b',
    comparison: '#6366f1',
    industry: '#ec4899',
};

type BlogPost = (typeof blogPosts)[number];

function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
    return (
        <Link href={`/blog/${post.slug}`} className={`${styles.blogCard} ${featured ? styles.featured : ''}`}>
            {post.heroImage && (
                <div className={styles.cardImage} data-anim="clip" data-anim-delay="0.1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.heroImage} alt={post.title} loading="lazy" width={640} height={640} data-parallax />
                </div>
            )}
            <div className={styles.cardContent}>
                <div className={styles.cardMeta}>
                    <span className={styles.categoryTag} style={{ '--cat': categoryColors[post.category] } as CSSProperties}>
                        {categoryLabels[post.category]}
                    </span>
                    <span className={styles.readTime}>{post.readTime}</span>
                </div>
                <h2 className={styles.cardTitle}>{post.title}</h2>
                <p className={styles.cardExcerpt}>{post.excerpt}</p>
                <div className={styles.cardFooter}>
                    <span className={styles.publishDate}>
                        {new Date(post.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className={styles.readMore}>
                        Read Article <span className={styles.readMoreIcon} aria-hidden="true"><IconArrowRight size={16} /></span>
                    </span>
                </div>
            </div>
        </Link>
    );
}

export default async function BlogPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const [featuredPost, ...otherPosts] = blogPosts;

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Blog',
                        name: 'FusionEco CAFM Blog',
                        description: 'Expert insights on CAFM software, facility management, and smart buildings.',
                        url: absoluteUrl('/blog', locale),
                        publisher: {
                            '@type': 'Organization',
                            name: 'FusionEco',
                        },
                    }),
                }}
            />

            <PageHero
                locale={locale}
                crumbs={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }]}
                eyebrow="Blog & Resources"
                title="Insights for Modern Facility Management"
                lead="Guides, case studies, and expert analysis to help you optimize building operations across the GCC."
            />

            <section className={`section ${styles.blogSection}`}>
                <div className="container">
                    {featuredPost && (
                        <div className={styles.featuredWrap} data-anim="fade-up">
                            <PostCard post={featuredPost} featured />
                        </div>
                    )}
                    {otherPosts.length > 0 && (
                        <div className={styles.blogGrid} data-anim-stagger="pop">
                            {otherPosts.map((post) => (
                                <PostCard key={post.slug} post={post} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <CtaBand title="Put these ideas to work in your buildings" sub="Book a personalized demo and see how FusionEco solves your facility management challenges." />
        </>
    );
}
