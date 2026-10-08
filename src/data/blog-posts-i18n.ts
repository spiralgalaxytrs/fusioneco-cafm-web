import type { BlogPost } from './blog-posts';
import { BLOG_POSTS_AR } from './blog-posts-ar';

type Translatable = Pick<BlogPost, 'title' | 'metaTitle' | 'metaDescription' | 'excerpt' | 'readTime' | 'content'>;

const OVERRIDES: Record<string, Record<string, Partial<Translatable>>> = { ar: BLOG_POSTS_AR };

/** Blog post with its translated fields for the locale (falls back to English per field). */
export function localizePost<T extends BlogPost | undefined>(post: T, locale: string): T {
    if (!post) return post;
    const o = OVERRIDES[locale]?.[post.slug];
    return (o ? { ...post, ...o } : post) as T;
}
