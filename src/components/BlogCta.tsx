import Link from 'next/link';
import SplitWords from '@/components/SplitWords';
import styles from './BlogCta.module.css';

export default function BlogCta() {
    return (
        <section className={styles.ctaSection}>
            <div className="container">
                <div className={`cta-band ${styles.ctaBand}`} data-anim="panel">
                    <div className={styles.ctaGlow} aria-hidden="true" data-parallax-x />
                    <div className="cta-band__copy">
                        <span className={styles.ctaTag}>🚀 FusionEco CAFM Platform</span>
                        <h2 className={styles.ctaTitle} data-anim="words"><SplitWords text="Stop managing buildings with spreadsheets. Start with FusionEco." /></h2>
                        <p className={styles.ctaSubtitle}>
                            FusionEco is the connected CAFM platform trusted by 50+ enterprise facilities across the GCC. Automate PPM, track assets, monitor energy, and manage vendors — all from one dashboard. Book a free 30-minute demo with our CAFM experts.
                        </p>
                    </div>
                    <div className={`cta-band__actions ${styles.ctaActions}`} data-anim-stagger="pop">
                        <Link href="/book-demo" className={styles.ctaPrimary}>
                            Book a Free Demo Call →
                        </Link>
                        <Link href="/contact" className={styles.ctaSecondary}>
                            Talk to a CAFM Expert
                        </Link>
                    </div>
                    <div className={styles.ctaStats} data-anim-stagger="slide">
                        <div className={styles.ctaStatItem}>
                            <div className={styles.ctaStatValue} data-count>50+</div>
                            <div className={styles.ctaStatLabel}>Enterprise Facilities</div>
                        </div>
                        <div className={styles.ctaStatItem}>
                            <div className={styles.ctaStatValue} data-count>40%</div>
                            <div className={styles.ctaStatLabel}>Avg. Cost Reduction</div>
                        </div>
                        <div className={styles.ctaStatItem}>
                            <div className={styles.ctaStatValue} data-count>98%</div>
                            <div className={styles.ctaStatLabel}>PPM Compliance Rate</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
