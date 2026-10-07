import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts, getBlogPostBySlug, getAllBlogSlugs } from '@/data/blog-posts';
import { getBlogKeywords } from '@/data/seo-keywords';
import BlogCta from '@/components/BlogCta';
import SplitWords from '@/components/SplitWords';
import { IconArrowRight } from '@/components/Icons';
import styles from './page.module.css';

interface Props {
    params: Promise<{ slug: string; locale: string }>;
}

export async function generateStaticParams() {
    return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);
    if (!post) return { title: 'Not Found' };

    const allKeywords = getBlogKeywords(slug);

    return {
        title: post.metaTitle,
        description: post.metaDescription,
        keywords: allKeywords,
        openGraph: {
            title: post.metaTitle,
            description: post.metaDescription,
            type: 'article',
            publishedTime: post.publishDate,
        },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) return notFound();

    const relatedPosts = post.relatedPosts
        .map((s) => blogPosts.find((p) => p.slug === s))
        .filter(Boolean);

    const categoryLabels: Record<string, string> = {
        guide: 'Guide',
        'case-study': 'Case Study',
        comparison: 'Comparison',
        industry: 'Industry',
    };

    // Article JSON-LD + BreadcrumbList
    const schemas = [
        {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.publishDate,
            author: { '@type': 'Organization', name: 'FusionEco' },
            publisher: {
                '@type': 'Organization',
                name: 'FusionEco',
                url: 'https://fusioneco.com',
            },
            mainEntityOfPage: `https://fusioneco.com/blog/${post.slug}`,
            keywords: getBlogKeywords(slug).join(', '),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fusioneco.com' },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://fusioneco.com/blog' },
                { '@type': 'ListItem', position: 3, name: post.title, item: `https://fusioneco.com/blog/${post.slug}` },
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
                .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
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

            {/* Header */}
            <section className={styles.heroSection}>
                <div className={styles.heroBackground} aria-hidden="true" />
                <div className={`container ${styles.heroContent}`} data-anim-hero data-hero-intro>
                    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
                        <Link href="/">Home</Link>
                        <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
                        <Link href="/blog">Blog</Link>
                        <span className={styles.breadcrumbSep} aria-hidden="true">/</span>
                        <span className={styles.breadcrumbCurrent}>{categoryLabels[post.category]}</span>
                    </nav>
                    <div className={styles.postMeta}>
                        <span className={styles.categoryTag}>{categoryLabels[post.category]}</span>
                        <span className={styles.dot} aria-hidden="true">·</span>
                        <span>{post.readTime} read</span>
                        <span className={styles.dot} aria-hidden="true">·</span>
                        <span>{new Date(post.publishDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <h1 className={styles.postTitle}>{post.title}</h1>
                    <p className={styles.postExcerpt}>{post.excerpt}</p>
                </div>
            </section>

            {/* Hero Image */}
            {post.heroImage && (
                <div className={styles.heroImageSection}>
                    <div className="container">
                        <div className={styles.heroFrame}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={post.heroImage} alt={post.title} className={styles.heroImg} data-parallax="float" data-anim="clip" />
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
                                <h3>Explore Related Solutions</h3>
                                <div className={styles.solutionLinks} data-anim-stagger="pop">
                                    {post.relatedSolutions.map((sol) => (
                                        <Link key={sol} href={`/solutions/${sol}`} className={styles.solutionLink}>
                                            {sol.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} →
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
                            <h2 className="section-title" data-anim="words"><SplitWords text="Related Articles" /></h2>
                        </div>
                        <div className={styles.relatedGrid} data-anim-stagger="tilt">
                            {relatedPosts.map((rp) => rp && (
                                <Link key={rp.slug} href={`/blog/${rp.slug}`} className={`ui-card ${styles.relatedCard}`}>
                                    <span className={styles.relatedCategory}>{categoryLabels[rp.category]}</span>
                                    <h3>{rp.title}</h3>
                                    <span className={styles.relatedRead}>
                                        {rp.readTime} read
                                        <span className={styles.relatedArrow} aria-hidden="true"><IconArrowRight size={16} /></span>
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <BlogCta />
        </>
    );
}
