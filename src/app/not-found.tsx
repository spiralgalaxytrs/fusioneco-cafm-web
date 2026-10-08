import en from '@/messages/en.json';
import ar from '@/messages/ar.json';
import './globals.css';

/**
 * Root 404 for URLs that match no route (e.g. unknown slugs on routes with dynamicParams = false),
 * where the locale layout is unavailable. Kept static — reading the locale from request headers
 * would make it dynamic and Next would then answer 200 — so it shows both languages.
 */
export default function RootNotFound() {
    return (
        <html lang="en">
            <head>
                <title>{`404 — ${en.notFound.title} | FusionEco`}</title>
                <meta name="robots" content="noindex" />
            </head>
            <body style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#04191a', color: '#fff', textAlign: 'center', padding: 24 }}>
                <main style={{ display: 'grid', gap: 28 }}>
                    <p style={{ fontSize: '5rem', fontWeight: 800, color: '#5eead4', margin: 0 }}>404</p>
                    {[{ t: en.notFound, prefix: '', dir: 'ltr', lang: 'en' }, { t: ar.notFound, prefix: '/ar', dir: 'rtl', lang: 'ar' }].map(({ t, prefix, dir, lang }) => (
                        <section key={lang} lang={lang} dir={dir}>
                            <h1 style={{ color: '#fff', margin: '0 0 8px', fontSize: '1.6rem' }}>{t.title}</h1>
                            <p style={{ color: 'rgba(226,244,241,.8)', margin: '0 0 16px' }}>{t.subtitle}</p>
                            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                                <a href={`${prefix}/`} className="btn btn-primary">{t.home}</a>
                                <a href={`${prefix}/book-demo`} className="btn btn-outline">{t.demo}</a>
                            </div>
                        </section>
                    ))}
                </main>
            </body>
        </html>
    );
}
