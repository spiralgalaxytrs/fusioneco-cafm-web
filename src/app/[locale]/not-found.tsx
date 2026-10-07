import { Link } from '@/i18n/routing';
import styles from './not-found.module.css';

export default function NotFound() {
    return (
        <div className={styles.notFound}>
            <div className={styles.gridBg} aria-hidden="true" />
            <div className={styles.glow} aria-hidden="true" />
            <div className={`container ${styles.content}`} data-hero-intro>
                <div className={styles.code}>404</div>
                <h1>Page Not Found</h1>
                <p>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
                <div className={styles.actions}>
                    <Link href="/" className="btn btn-primary btn-lg">Go to Homepage</Link>
                    <Link href="/book-demo" className="btn btn-outline btn-lg">Book a Demo</Link>
                </div>
            </div>
        </div>
    );
}
