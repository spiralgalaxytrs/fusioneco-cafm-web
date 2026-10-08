import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import styles from './not-found.module.css';

export default function NotFound() {
    const t = useTranslations('notFound');
    return (
        <div className={styles.notFound}>
            <div className={styles.gridBg} aria-hidden="true" />
            <div className={styles.glow} aria-hidden="true" />
            <div className={`container ${styles.content}`} data-hero-intro>
                <div className={styles.code}>404</div>
                <h1>{t('title')}</h1>
                <p>{t('subtitle')}</p>
                <div className={styles.actions}>
                    <Link href="/" className="btn btn-primary btn-lg">{t('home')}</Link>
                    <Link href="/book-demo" className="btn btn-outline btn-lg">{t('demo')}</Link>
                </div>
            </div>
        </div>
    );
}
