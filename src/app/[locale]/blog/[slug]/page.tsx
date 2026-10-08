import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { blogPosts, getBlogPostBySlug, getAllBlogSlugs } from '@/data/blog-posts';
import { getBlogKeywords } from '@/data/seo-keywords';
import { PageHero, CtaBand } from '@/components/site';
import { buildMetadata, absoluteUrl, localePath, SITE_URL } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import { localizePost } from '@/data/blog-posts-i18n';
import { SOLUTION_STORIES } from '@/data/stories';
import SplitWords from '@/components/SplitWords';
import { IconArrowRight } from '@/components/Icons';
import styles from './page.module.css';

interface Props {
    params: Promise<{ slug: string; locale: string }>;
}

/** Unknown slugs get a real 404 status instead of a streamed not-found page. */
export const dynamicParams = false;

export async function generateStaticParams() {
    return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug, locale } = await params;
    const L = localizer(locale);
    const post = localizePost(getBlogPostBySlug(slug), locale);
    if (!post) return { title: L('Not Found') };
    const meta = buildMetadata({
        path: `/blog/${slug}`,
        locale,
        title: post.metaTitle,
        description: post.metaDescription,
        keywords: getBlogKeywords(slug),
        type: 'article',
        ...(post.heroImage ? { image: { url: post.heroImage, width: 640, height: 640, alt: post.title } } : {}),
    });
    return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.publishDate } };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug, locale } = await params;
    setRequestLocale(locale);
    const L = localizer(locale);
    const post = localizePost(getBlogPostBySlug(slug), locale);

    if (!post) return notFound();

    const relatedPosts = post.relatedPosts
        .map((s) => localizePost(blogPosts.find((p) => p.slug === s), locale))
        .filter(Boolean);

    const categoryLabels: Record<string, string> = {
        guide: L('Guide'),
        'case-study': L('Case Study'),
        comparison: L('Comparison'),
        industry: L('Industry'),
    };

    // Article JSON-LD + BreadcrumbList
    const schemas = [
        {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.publishDate,
            author: { '@type': 'Organization', name: L('FusionEco') },
            image: post.heroImage ? `${SITE_URL}${post.heroImage}` : `${SITE_URL}/og-image.jpg`,
            publisher: {
                '@type': 'Organization',
                name: L('FusionEco'),
                url: SITE_URL,
                logo: { '@type': 'ImageObject', url: `${SITE_URL}/fusion-eco.png` },
            },
            mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`, locale),
            keywords: getBlogKeywords(slug).join(', '),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: L('Home'), item: absoluteUrl('/', locale) },
                { '@type': 'ListItem', position: 2, name: L('Blog'), item: absoluteUrl('/blog', locale) },
                { '@type': 'ListItem', position: 3, name: post.title, item: absoluteUrl(`/blog/${post.slug}`, locale) },
            ],
        },
    ];

    // Simple markdown-to-HTML conversion for content
    const renderContent = (markdown: string) => {
        const lines = markdown.split('\n');
        const elements: string[] = [];
        let inTable = false;
        let tableRows: string[] = [];

        const processInline = (text: string) => {
            return text
                .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.+?)\*/g, '<em>$1</em>')
                .replace(/`(.+?)`/g, '<code>$1</code>')
                .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, href: string) =>
                    `<a href="${href.startsWith('/') && !href.startsWith('/images/') ? localePath(href, locale) : href}">${label}</a>`);
        };

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];

            // Table handling
            if (line.startsWith('|')) {
                if (!inTable) {
                    inTable = true;
                    tableRows = [];
                }
                // Skip separator row
                if (line.match(/^\|[\s-:|]+\|$/)) continue;
                tableRows.push(line);
                continue;
            } else if (inTable) {
                inTable = false;
                if (tableRows.length > 0) {
                    const headerCells = tableRows[0].split('|').filter((c) => c.trim());
                    const bodyRows = tableRows.slice(1);
                    let tableHTML = '<div class="' + styles.tableWrapper + '"><table><thead><tr>';
                    headerCells.forEach((cell) => {
                        tableHTML += `<th>${processInline(cell.trim())}</th>`;
                    });
                    tableHTML += '</tr></thead><tbody>';
                    bodyRows.forEach((row) => {
                        const cells = row.split('|').filter((c) => c.trim());
                        tableHTML += '<tr>';
                        cells.forEach((cell) => {
                            tableHTML += `<td>${processInline(cell.trim())}</td>`;
                        });
                        tableHTML += '</tr>';
                    });
                    tableHTML += '</tbody></table></div>';
                    elements.push(tableHTML);
                }
            }

            // Headings
            if (line.startsWith('### ')) {
                elements.push(`<h3>${processInline(line.slice(4))}</h3>`);
            } else if (line.startsWith('## ')) {
                elements.push(`<h2>${processInline(line.slice(3))}</h2>`);
            }
            // List items
            else if (line.startsWith('- ')) {
                // Check if previous element was a list
                const prev = elements[elements.length - 1];
                const item = `<li>${processInline(line.slice(2))}</li>`;
                if (prev && prev.startsWith('<ul>')) {
                    elements[elements.length - 1] = prev.replace('</ul>', item + '</ul>');
                } else {
                    elements.push(`<ul>${item}</ul>`);
                }
            }
            // Numbered list
            else if (line.match(/^\d+\.\s/)) {
                const text = line.replace(/^\d+\.\s/, '');
                const prev = elements[elements.length - 1];
                const item = `<li>${processInline(text)}</li>`;
                if (prev && prev.startsWith('<ol>')) {
                    elements[elements.length - 1] = prev.replace('</ol>', item + '</ol>');
                } else {
                    elements.push(`<ol>${item}</ol>`);
                }
            }
            // Horizontal rule
            else if (line.trim() === '---') {
                elements.push('<hr />');
            }
            // Image: ![alt](url)
            else if (line.match(/^!\[([^\]]*)\]\(([^)]+)\)/)) {
                const match = line.match(/^!\[([^\]]*)\]\(([^)]+)\)/);
                if (match) {
                    const alt = match[1];
                    const src = match[2];
                    elements.push(`<figure class="${styles.contentImage}"><img src="${src}" alt="${alt}" loading="lazy" />${alt ? `<figcaption>${alt}</figcaption>` : ''}</figure>`);
                }
            }
            // Empty line
            else if (line.trim() === '') {
                continue;
            }
            // Paragraph
            else {
                elements.push(`<p>${processInline(line)}</p>`);
            }
        }

        // Flush remaining table
        if (inTable && tableRows.length > 0) {
            const headerCells = tableRows[0].split('|').filter((c) => c.trim());
            const bodyRows = tableRows.slice(1);
            let tableHTML = '<div class="' + styles.tableWrapper + '"><table><thead><tr>';
            headerCells.forEach((cell) => {
                tableHTML += `<th>${processInline(cell.trim())}</th>`;
            });
            tableHTML += '</tr></thead><tbody>';
            bodyRows.forEach((row) => {
                const cells = row.split('|').filter((c) => c.trim());
                tableHTML += '<tr>';
                cells.forEach((cell) => {
                    tableHTML += `<td>${processInline(cell.trim())}</td>`;
                });
                tableHTML += '</tr>';
            });
            tableHTML += '</tbody></table></div>';
            elements.push(tableHTML);
        }

        return elements.join('\n');
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

            {/* Header — breadcrumb trail is visual only; BreadcrumbList is in the schemas above */}
            <PageHero
                locale={locale}
                eyebrow={L('{category} · {readTime} read · {date}', { category: categoryLabels[post.category], readTime: post.readTime, date: new Date(post.publishDate).toLocaleDateString(locale === 'ar' ? 'ar-AE' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' }) })}
                title={post.title}
                lead={post.excerpt}
                extra={
                    <nav className={styles.breadcrumbs} aria-label={L('Breadcrumb')}>
                        <Link href="/">{L('Home')}</Link>
                        <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
                        <Link href="/blog">{L('Blog')}</Link>
                        <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
                        <span className={styles.breadcrumbCurrent} aria-current="page">{categoryLabels[post.category]}</span>
                    </nav>
                }
            />

            {/* Hero Image */}
            {post.heroImage && (
                <div className={styles.heroImageSection}>
                    <div className="container">
                        <div className={styles.heroFrame}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={post.heroImage} alt={post.title} className={styles.heroImg} width={640} height={640} data-anim="clip" />
                        </div>
                    </div>
                </div>
            )}

            {/* Content */}
            <article className={styles.articleSection}>
                <div className={`container ${styles.articleLayout} ${post.relatedSolutions.length > 0 ? styles.withAside : ''}`}>
                    <div className={styles.articleContent} data-anim-children dangerouslySetInnerHTML={{ __html: renderContent(post.content) }} />

                    {/* Solutions CTA */}
                    {post.relatedSolutions.length > 0 && (
                        <aside className={styles.articleAside}>
                            <div className={styles.solutionsCta} data-anim="scale">
                                <h3>{L('Explore Related Solutions')}</h3>
                                <div className={styles.solutionLinks} data-anim-stagger="pop">
                                    {post.relatedSolutions.map((sol) => (
                                        <Link key={sol} href={`/solutions/${sol}`} className={styles.solutionLink}>
                                            {SOLUTION_STORIES[sol] ? L(SOLUTION_STORIES[sol].name) : sol.replace(/-/g, ' ')} →
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    )}
                </div>
            </article>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
                <section className="section section-light">
                    <div className="container">
                        <div className="section-head">
                            <h2 className="section-title" data-anim="words"><SplitWords text={L('Related Articles')} /></h2>
                        </div>
                        <div className={styles.relatedGrid} data-anim-stagger="rise">
                            {relatedPosts.map((rp) => rp && (
                                <Link key={rp.slug} href={`/blog/${rp.slug}`} className={`ui-card ${styles.relatedCard}`}>
                                    <span className={styles.relatedCategory}>{categoryLabels[rp.category]}</span>
                                    <h3>{rp.title}</h3>
                                    <span className={styles.relatedRead}>
                                        {L('{readTime} read', { readTime: rp.readTime })}
                                        <span className={styles.relatedArrow} aria-hidden="true"><IconArrowRight size={16} /></span>
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <CtaBand title={L('See how FusionEco solves this in your buildings')} sub={L('Book a personalized 30-minute demo of the FusionEco CAFM platform.')} />
        </>
    );
}
