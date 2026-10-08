import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { HOMEPAGE_KEYWORDS } from '@/data/seo-keywords';
import { solutions } from '@/data/solutions';
import { industries } from '@/data/industries';
import { KEY_POINTS } from '@/data/platform';
import { INDUSTRY_STORIES, SOLUTION_STORIES } from '@/data/stories';
import {
    HERO_POINTS, WHAT_HIGHLIGHTS, ENERGY_PROBLEMS, VALUE_CHAIN, ENERGY_APPROACH, ENERGY_CAPABILITIES,
    ENERGY_STEPS, ARCHITECTURE, ENERGY_OUTCOMES, INDUSTRY_ENERGY,
} from '@/data/energy';
import { buildMetadata, faqSchema } from '@/lib/seo';
import {
    SolutionCard, PictCard, StepChain, Architecture, Section, SectionHeading, ProductShot,
    PathRows, Outcomes, CtaBand, FaqCards, JsonLd, siteStyles as s,
} from '@/components/site';
import Pictogram, { INDUSTRY_PICTOGRAM } from '@/components/Pictogram';
import HeroSlider from '@/components/home/HeroSlider';
import { IconArrowRight } from '@/components/Icons';
import styles from '@/components/home/Home.module.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return buildMetadata({
        path: '/',
        locale,
        title: 'FusionEco — Smart Energy Management & CAFM Platform for the GCC',
        description: 'FusionEco is a smart energy management and CAFM platform: live energy monitoring, HVAC optimisation, lighting control and carbon analytics on your existing building systems, joined to maintenance and assets. UAE, Oman, KSA and GCC.',
        keywords: [
            'smart energy management', 'energy management system', 'building energy management', 'HVAC optimisation',
            'energy monitoring', 'facility energy management', 'carbon reporting', 'energy management Oman', ...HOMEPAGE_KEYWORDS,
        ],
    });
}

export default async function HomePage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations();
    const faqs = t.raw('faq.items') as { q: string; a: string }[];

    return (
        <>
            <JsonLd data={faqSchema(faqs)} />

            {/* ===== HERO — smart energy management on existing infrastructure ===== */}
            <section className={`${styles.ehero} on-dark`} aria-labelledby="hero-title">
                <div className={`container ${styles.eheroInner}`}>
                    <div className={styles.eheroCopy} data-hero-intro data-anim-hero>
                        <span className={styles.eheroEyebrow} data-pt>
                            <Pictogram name="leaf" size={18} /> FusionEco · Smart Energy Management · GCC
                        </span>
                        <h1 id="hero-title" className={styles.eheroTitle} data-pt>
                            Smarter Energy.<br />
                            <em>Existing Infrastructure.</em><br />
                            Lower Consumption.
                        </h1>
                        <p className={styles.eheroLead} data-pt>
                            FusionEco is a smart energy management and CAFM platform. It reads live data from the meters, HVAC,
                            lighting and building systems you already have — and turns it into energy visibility, alerts and action,
                            without major replacement works.
                        </p>
                        <ul className={styles.eheroPoints} data-pt aria-label="What FusionEco manages">
                            {HERO_POINTS.map((p) => (
                                <li key={p.label}>
                                    <span className={styles.eheroPict}><Pictogram name={p.pictogram} size={28} /></span>
                                    <span>{p.label}</span>
                                </li>
                            ))}
                        </ul>
                        <div className={styles.eheroActions} data-pt>
                            <Link href="/book-demo" className="btn btn-primary btn-lg">
                                {t('hero.cta')} <IconArrowRight size={18} />
                            </Link>
                            <a href="#what-is-fusioneco" className={s.btnGhostDark}>Explore Platform</a>
                        </div>
                        <p className={styles.eheroTagline} data-pt>Smarter control. Lower costs. Greener operations.</p>
                    </div>
                </div>
                <HeroSlider />
                <nav className={`${s.ticker} ${styles.eheroTicker}`} aria-label="Solutions">
                    <div className={s.tickerTrack}>
                        {[0, 1].map((copy) => (
                            <ul key={copy} className={styles.tickerList} aria-hidden={copy === 1 ? true : undefined}>
                                {solutions.map((sol) => (
                                    <li key={sol.slug}>
                                        <Link href={`/solutions/${sol.slug}`} className={s.tickerItem} tabIndex={copy === 1 ? -1 : undefined}>
                                            {SOLUTION_STORIES[sol.slug].name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </nav>
            </section>

            {/* ===== WHAT IS FUSIONECO ===== */}
            <Section id="what-is-fusioneco" labelledBy="what-title">
                <div className={`${s.split} ${s.splitWide}`}>
                    <div className={s.stack}>
                        <span className={s.pill} data-anim="fade-in">What is FusionEco?</span>
                        <h2 id="what-title" data-anim="fade-up">
                            One platform to monitor, analyse and act on <span className="text-brand-gradient">building energy</span>
                        </h2>
                        <p data-anim="fade-up">
                            FusionEco reads live values from building equipment through its BMS connections and shows them as simple
                            pages — one per type of equipment — with alarms, history and plain-language notes on what needs attention.
                        </p>
                        <p data-anim="fade-up">
                            Because it is part of a complete CAFM platform, every reading is linked to the asset it measures, so an
                            energy problem becomes a work order with the full history in hand.
                        </p>
                        <ul className={styles.highlights} aria-label="What FusionEco covers" data-anim-stagger="fade">
                            {WHAT_HIGHLIGHTS.map((h) => <li key={h}>{h}</li>)}
                        </ul>
                        <div className={s.actions}>
                            <Link href="/solutions/iot-energy-management" className="btn btn-primary">Explore energy management</Link>
                            <Link href="/solutions" className="btn btn-outline">All solutions</Link>
                        </div>
                    </div>
                    <div data-anim="clip">
                        <ProductShot shot="utilitiesHome" caption />
                    </div>
                </div>
            </Section>

            {/* ===== THE ENERGY PROBLEM ===== */}
            <Section tint="light" id="energy-problem" labelledBy="problem-title">
                <SectionHeading
                    id="problem-title"
                    eyebrow="The energy problem"
                    title="Energy you can’t see is"
                    accent="energy you can’t save"
                    sub="Most buildings already have the equipment and the data. What they lack is one connected view that turns readings into decisions."
                    tone="rose"
                />
                <div className={s.grid4} data-anim-stagger="rise">
                    {ENERGY_PROBLEMS.map((p) => <PictCard key={p.title} {...p} variant="problem" />)}
                </div>
                <div className={styles.chainWrap}>
                    <h3 className={styles.chainTitle} data-anim="fade-up">From problem to savings</h3>
                    <StepChain steps={VALUE_CHAIN} numbered={false} label="From problem to savings" highlightLast />
                </div>
            </Section>

            {/* ===== HOW FUSIONECO SOLVES IT ===== */}
            <Section id="how-fusioneco-solves-it" labelledBy="solve-title">
                <SectionHeading
                    id="solve-title"
                    eyebrow="How FusionEco solves it"
                    title="It connects existing infrastructure and turns energy data into"
                    accent="actionable intelligence"
                />
                <PathRows rows={ENERGY_APPROACH} />
            </Section>

            {/* ===== SMART ENERGY CAPABILITIES ===== */}
            <Section tint="light" id="capabilities" labelledBy="capabilities-title">
                <SectionHeading
                    id="capabilities-title"
                    eyebrow="Smart energy capabilities"
                    title="Everything you need to"
                    accent="manage energy"
                    sub="Real capabilities of the FusionEco utilities module — each one a live page in the running platform."
                />
                <div className={s.grid3} data-anim-stagger="rise">
                    {ENERGY_CAPABILITIES.map((c) => <PictCard key={c.title} {...c} />)}
                </div>
            </Section>

            {/* ===== HOW IT WORKS ===== */}
            <Section id="how-it-works" labelledBy="how-title">
                <SectionHeading
                    id="how-title"
                    eyebrow="How it works"
                    title="Five steps from"
                    accent="connection to savings"
                    sub="Start with the systems you already have. Nothing needs to be ripped out first."
                />
                <StepChain steps={ENERGY_STEPS} label="How FusionEco works" />
            </Section>

            {/* ===== CONNECTED ENERGY ARCHITECTURE ===== */}
            <Section tint="dark" id="architecture" labelledBy="arch-title">
                <SectionHeading
                    id="arch-title"
                    eyebrow="Connected energy architecture"
                    title="Fits into the building"
                    accent="you already run"
                    sub="FusionEco sits on top of existing meters, sensors and building systems — integration-friendly, not rip-and-replace."
                />
                <Architecture nodes={ARCHITECTURE} />
            </Section>

            {/* ===== BUSINESS OUTCOMES ===== */}
            <Section id="outcomes" labelledBy="outcomes-title">
                <SectionHeading
                    id="outcomes-title"
                    eyebrow="Business outcomes"
                    title="Results the business"
                    accent="can see"
                />
                <div className={s.grid4} data-anim-stagger="pop">
                    {ENERGY_OUTCOMES.map((o) => <PictCard key={o.title} {...o} />)}
                </div>
            </Section>

            {/* ===== THE COMPLETE PLATFORM ===== */}
            <Section tint="light" id="solutions" labelledBy="solutions-title">
                <SectionHeading
                    id="solutions-title"
                    eyebrow="Beyond energy"
                    title={t('modules.title')}
                    sub="Energy is one part. The same building record runs maintenance, assets, permits, purchasing, a 3D digital twin and construction handover."
                />
                <div className={s.grid3} data-anim-stagger="rise">
                    {solutions.map((sol) => <SolutionCard key={sol.slug} slug={sol.slug} />)}
                </div>
            </Section>

            {/* ===== INDUSTRIES ===== */}
            <Section id="industries" labelledBy="industries-title">
                <SectionHeading
                    id="industries-title"
                    eyebrow="Industries we serve"
                    title={t('industries_section.title')}
                    sub={t('industries_section.subtitle')}
                />
                <div className={s.grid3} data-anim-stagger="rise">
                    {industries.map((ind) => {
                        const st = INDUSTRY_STORIES[ind.slug];
                        return (
                            <PictCard
                                key={ind.slug}
                                pictogram={INDUSTRY_PICTOGRAM[ind.slug]}
                                tone={st.tone}
                                title={st.name}
                                desc={INDUSTRY_ENERGY[ind.slug]}
                                href={`/industries/${ind.slug}`}
                                linkLabel={`Learn more about ${st.name}`}
                            />
                        );
                    })}
                </div>
                <div className={s.centerRow}>
                    <Link href="/industries" className="btn btn-outline">Explore all industries</Link>
                </div>
            </Section>

            {/* ===== WHY FUSIONECO ===== */}
            <Section tint="light" id="why-us" labelledBy="why-title">
                <SectionHeading
                    id="why-title"
                    eyebrow="Why FusionEco"
                    title="Built for facilities in the"
                    accent="Middle East"
                    sub="FusionEco is purpose-built for the regulatory and operational requirements of the GCC market."
                />
                <div className={s.grid3} data-anim-stagger="pop">
                    <PictCard pictogram="people" tone="teal" title="Native Arabic & English Support" desc="Fully bilingual interface and reporting system. Perfect for diverse teams and local regulatory compliance." />
                    <PictCard pictogram="report" tone="amber" title="GCC Compliance Ready" desc="Built-in support for UAE VAT, KSA E-Invoicing, SIRA protocols, and Estidama environmental standards." />
                    <PictCard pictogram="nodes" tone="indigo" title="Local Expertise & Hosting" desc="Data hosted locally in the UAE and KSA ensures absolute data sovereignty. Support teams based in Dubai and Riyadh." />
                </div>
                <div className={s.mt24}>
                    <Outcomes items={KEY_POINTS} />
                </div>
            </Section>

            {/* ===== FAQ + CTA ===== */}
            <FaqCards title={t("faq.title")} faqs={faqs} tint="plain" sub="Everything you need to know about CAFM software and smart facility management." />

            <CtaBand
                eyebrow="Talk to the FusionEco team"
                title="Turn your building’s energy data into value"
                sub="See how FusionEco can turn your building's energy data into measurable operational value."
                primary={{ href: '/book-demo', label: 'Book a Demo' }}
                secondary={{ href: '/solutions', label: 'Explore FusionEco' }}
            />
        </>
    );
}
