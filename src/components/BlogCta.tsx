import Link from 'next/link';
import styles from './BlogCta.module.css';

export default function BlogCta() {
    return (
        <section className={styles.ctaSection}>
            <div className={`container ${styles.ctaInner}`}>
                <div className={styles.ctaContent}>
                    <span className={styles.ctaTag}>🚀 FusionEco CAFM Platform</span>
                    <h2 className={styles.ctaTitle}>Stop managing buildings with spreadsheets. Start with FusionEco.</h2>
                    <p className={styles.ctaSubtitle}>
                        FusionEco is the connected CAFM platform trusted by 50+ enterprise facilities across the GCC. Automate PPM, track assets, monitor energy, and manage vendors — all from one dashboard. Book a free 30-minute demo with our CAFM experts.
                    </p>
                    <div className={styles.ctaActions}>
                        <Link href="/book-demo" className={styles.ctaPrimary}>
                            Book a Free Demo Call →
                        </Link>
                        <Link href="/contact" className={styles.ctaSecondary}>
                            Talk to a CAFM Expert
                        </Link>
                    </div>
                </div>
                <div className={styles.ctaStats}>
                    <div className={styles.ctaStatItem}>
                        <div className={styles.ctaStatValue}>50+</div>
                        <div className={styles.ctaStatLabel}>Enterprise Facilities</div>
                    </div>
                    <div className={styles.ctaStatItem}>
                        <div className={styles.ctaStatValue}>40%</div>
                        <div className={styles.ctaStatLabel}>Avg. Cost Reduction</div>
                    </div>
                    <div className={styles.ctaStatItem}>
                        <div className={styles.ctaStatValue}>98%</div>
                        <div className={styles.ctaStatLabel}>PPM Compliance Rate</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
