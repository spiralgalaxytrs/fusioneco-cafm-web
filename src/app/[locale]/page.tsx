import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { HOMEPAGE_KEYWORDS } from '@/data/seo-keywords';
import { solutions } from '@/data/solutions';
import { industries, INDUSTRY_PHOTOS } from '@/data/industries';
import { KEY_POINTS } from '@/data/platform';
import { INDUSTRY_STORIES, SOLUTION_STORIES } from '@/data/stories';
import {
    HERO_POINTS, WHAT_HIGHLIGHTS, ENERGY_PROBLEMS, VALUE_CHAIN, ENERGY_APPROACH, ENERGY_CAPABILITIES,
    ENERGY_STEPS, ARCHITECTURE, INDUSTRY_ENERGY,
} from '@/data/energy';
import { buildMetadata, faqSchema } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import {
    SolutionCard, PictCard, PhotoCard, StepChain, Section, SectionHeading,
    PathRows, Outcomes, CtaBand, FaqCards, JsonLd, siteStyles as s,
} from '@/components/site';
import Pictogram, { INDUSTRY_PICTOGRAM } from '@/components/Pictogram';
import HeroVideo from '@/components/home/HeroVideo';
import HowItWorksStepper from '@/components/site/HowItWorksStepper';
import ArchitectureTiers from '@/components/site/ArchitectureTiers';
import { IconArrowRight } from '@/components/Icons';
import { getIcon } from '@/utils/iconMap';
import styles from '@/components/home/Home.module.css';
import eco from '@/components/home/HomeEco.module.css';
import '@/components/home/home-polish.css';
import HomeFx from '@/components/home/HomeFx';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const L = localizer(locale);
    return buildMetadata({
        path: '/',
        locale,
        title: L('FusionEco — Smart Energy Management & CAFM Platform for the GCC'),
        description: L('FusionEco is a smart energy management and CAFM platform: live energy monitoring, HVAC optimisation, lighting control and carbon analytics on your existing building systems, joined to maintenance and assets. UAE, Oman, KSA and GCC.'),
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
    const L = localizer(locale);

    return (
        <div className="home-polish">
            <HomeFx />
            <JsonLd data={faqSchema(faqs)} />

            {/* ===== HERO — smart energy management on existing infrastructure ===== */}
            <section className={`${styles.ehero} on-dark`} aria-labelledby="hero-title">
                <div className={`container ${styles.eheroInner}`}>
                    <div className={styles.eheroCopy} data-hero-intro data-anim-hero>
                        <span className={styles.eheroEyebrow} data-pt>
                            <Pictogram name="leaf" size={18} /> {L('FusionEco · Smart Energy Management · GCC')}
                        </span>
                        <h1 id="hero-title" className={styles.eheroTitle} data-pt>
                            {L('Smarter Energy.')}<br />
                            <em>{L('Existing Infrastructure.')}</em><br />
                            {L('Lower Consumption.')}
                        </h1>
                        <p className={styles.eheroLead} data-pt>
                            {L('FusionEco is a smart energy management and CAFM platform. It reads live data from the meters, HVAC, lighting and building systems you already have — and turns it into energy visibility, alerts and action, without major replacement works.')}
                        </p>
                        <ul className={styles.eheroPoints} data-pt aria-label={L('What FusionEco manages')}>
                            {L(HERO_POINTS).map((p) => (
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
                            <a href="#what-is-fusioneco" className={s.btnGhostDark}>{L('Explore Platform')}</a>
                        </div>
                        <p className={styles.eheroTagline} data-pt>{L('Smarter control. Lower costs. Greener operations.')}</p>
                    </div>
                </div>
                <HeroVideo
                    lang={locale === 'ar' ? 'ar' : 'en'}
                    film="overview"
                    uhd
                    labels={{
                        alt: L('FusionEco product film: a city of buildings, a chiller alarm flagged early, a site worker raising a work order by voice, a technician closing it under a permit, and live energy and SLA results'),
                        pause: L('Pause background video'),
                        play: L('Play background video'),
                    }}
                />
                <nav className={`${s.ticker} ${styles.eheroTicker}`} aria-label={L('Solutions')}>
                    <div className={s.tickerTrack}>
                        {[0, 1].map((copy) => (
                            <ul key={copy} className={styles.tickerList} aria-hidden={copy === 1 ? true : undefined}>
                                {solutions
                                    .filter((sol) => [
                                        'cafm-software', 'iot-energy-management', 'asset-management',
                                        'vendor-management', 'smart-building-management', 'digital-twin',
                                        'ai-agents', 'construction-to-operations',
                                    ].includes(sol.slug))
                                    .map((sol) => (
                                        <li key={sol.slug}>
                                            <Link href={`/solutions/${sol.slug}`} className={s.tickerItem} tabIndex={copy === 1 ? -1 : undefined}>
                                                {L(SOLUTION_STORIES[sol.slug].name)}
                                            </Link>
                                        </li>
                                    ))}
                            </ul>
                        ))}
                    </div>
                </nav>
            </section>

            {/* ===== WHAT IS FUSIONECO ===== */}
            <section className={eco.whatSection} id="what-is-fusioneco" aria-labelledby="what-title">
                <div className="container">
                    <div className={eco.aboutSplit}>
                        <div className={eco.aboutCopy}>
                            <span className={eco.whatPill} data-anim="fade-in">
                                {getIcon('bar-chart', 14)}
                                <span>{L('What is FusionEco?')}</span>
                            </span>
                            <h2 id="what-title" className={eco.whatTitle} data-anim="fade-up">
                                {L('One platform to monitor, analyse and act on')}{' '}
                                <span className={eco.whatAccent}>{L('building energy')}</span>
                            </h2>
                            <p data-anim="fade-up">
                                {L('FusionEco reads live values from building equipment through its BMS connections and shows them as simple pages — one per type of equipment — with alarms, history and plain-language notes on what needs attention.')}
                            </p>
                            <p data-anim="fade-up">
                                {L('Because it is part of a complete CAFM platform, every reading is linked to the asset it measures, so an energy problem becomes a work order with the full history in hand.')}
                            </p>
                            <ul className={eco.whatChips} aria-label={L('What FusionEco covers')} data-anim-stagger="fade">
                                {L(WHAT_HIGHLIGHTS).map((h) => (
                                    <li key={h} className={eco.whatChip}>
                                        <span className={eco.whatChipIcon} aria-hidden="true">{getIcon('cpu', 13)}</span>
                                        <span>{h}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link href="/solutions" className={eco.btnBluePill}>
                                <span>{L('All solutions')}</span>
                                <span className={eco.btnCircleArrow} aria-hidden="true">
                                    <IconArrowRight size={13} />
                                </span>
                            </Link>
                        </div>

                        <div className={eco.whatVisualWrap} data-anim="clip">
                            <Image
                                src="/images/home/what-fusioneco-right.jpg"
                                alt={L('Utilities home — every building system at a glance: Main meter readings, One card per building system, Attention status')}
                                fill
                                loading="eager"
                                sizes="(max-width: 900px) 100vw, 680px"
                                className={eco.whatVisualImg}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== THE ENERGY PROBLEM ===== */}
            <section className={eco.problemSection} id="energy-problem" aria-labelledby="problem-title">
                <div className="container">
                    <div className={eco.headCenter}>
                        <span className={eco.problemPill} data-anim="fade-in">
                            {getIcon('zap', 14)}
                            <span>{L('The energy problem')}</span>
                        </span>
                        <h2 id="problem-title" className={eco.secTitle} data-anim="fade-up">
                            {L('Energy you can’t see is')}<br />
                            <span className={eco.problemTitleAccent}>{L('energy you can’t save')}</span>
                        </h2>
                        <div className={eco.problemDash} aria-hidden="true">
                            <span />
                            <span />
                        </div>
                        <p className={eco.secSub} data-anim="fade-up" data-anim-delay="0.1">
                            {L('Most buildings already have the equipment and the data. What they lack is one connected view that turns readings into decisions.')}
                        </p>
                    </div>
                    <div className={eco.problemGrid4} data-anim-stagger="rise">
                        {L(ENERGY_PROBLEMS).map((p) => {
                            const toneMap: Record<string, string> = {
                                rose: eco.toneRose,
                                sky: eco.toneSky,
                                amber: eco.toneAmber,
                                indigo: eco.toneIndigo,
                                emerald: eco.toneEmerald,
                                teal: eco.toneTeal,
                            };
                            const iconMap: Record<string, string> = {
                                coins: 'dollar-sign',
                                fan: 'wind',
                                bulb: 'zap',
                                eyeoff: 'activity',
                                clipboard: 'clipboard',
                                unlink: 'link',
                                ruler: 'bar-chart',
                                globe: 'shield',
                            };
                            return (
                                <article key={p.title} className={eco.problemCard}>
                                    <div className={eco.problemCardHead}>
                                        <span className={`${eco.problemIconCircle} ${toneMap[p.tone ?? 'sky'] ?? eco.toneSky}`} aria-hidden="true">
                                            {getIcon(iconMap[p.pictogram] ?? 'zap', 18)}
                                        </span>
                                        <h3>{p.title}</h3>
                                    </div>
                                    <p>{p.desc}</p>
                                    <span className={eco.problemArrow} aria-hidden="true">
                                        <IconArrowRight size={13} />
                                    </span>
                                </article>
                            );
                        })}
                    </div>
                    <div className={styles.chainWrap}>
                        <h3 className={styles.chainTitle} data-anim="fade-up">{L('From problem to savings')}</h3>
                        <StepChain steps={L(VALUE_CHAIN)} numbered={false} label={L('From problem to savings')} highlightLast />
                    </div>
                </div>
            </section>

            {/* ===== HOW FUSIONECO SOLVES IT ===== */}
            <Section id="how-fusioneco-solves-it" labelledBy="solve-title">
                <SectionHeading
                    id="solve-title"
                    eyebrow={L('How FusionEco solves it')}
                    title={L('It connects existing infrastructure and turns energy data into')}
                    accent={L('actionable intelligence')}
                />
                <PathRows rows={L(ENERGY_APPROACH)} />
            </Section>

            {/* ===== SMART ENERGY CAPABILITIES ===== */}
            <Section tint="light" id="capabilities" labelledBy="capabilities-title">
                <SectionHeading
                    id="capabilities-title"
                    eyebrow={L('Smart energy capabilities')}
                    title={L('Everything you need to')}
                    accent={L('manage energy')}
                    sub={L('Real capabilities of the FusionEco utilities module — each one a live page in the running platform.')}
                />
                <div className={s.grid3} data-anim-stagger="rise">
                    {L(ENERGY_CAPABILITIES).map((c) => <PictCard key={c.title} {...c} />)}
                </div>
            </Section>

            {/* ===== HOW IT WORKS ===== */}
            <Section id="how-it-works" labelledBy="how-title">
                <SectionHeading
                    id="how-title"
                    eyebrow={L('How it works')}
                    title={L('Five steps from')}
                    accent={L('connection to savings')}
                    sub={L('Start with the systems you already have. Nothing needs to be ripped out first.')}
                />
                <HowItWorksStepper steps={L(ENERGY_STEPS)} label={L('How FusionEco works')} />
            </Section>

            {/* ===== CONNECTED ENERGY ARCHITECTURE ===== */}
            <Section tint="light" id="architecture" labelledBy="arch-title">
                <SectionHeading
                    id="arch-title"
                    eyebrow={L('Connected energy architecture')}
                    title={L('Fits into the building')}
                    accent={L('you already run')}
                    sub={L('FusionEco sits on top of existing meters, sensors and building systems — integration-friendly, not rip-and-replace.')}
                />
                <ArchitectureTiers nodes={L(ARCHITECTURE)} label={L('Connected energy architecture')} />
            </Section>

            {/* ===== BUSINESS OUTCOMES ===== */}
            {/* <Section id="outcomes" labelledBy="outcomes-title">
                <SectionHeading
                    id="outcomes-title"
                    eyebrow={L('Business outcomes')}
                    title={L('Results the business')}
                    accent={L('can see')}
                />
                <div className={s.grid4} data-anim-stagger="pop">
                    {L(ENERGY_OUTCOMES).map((o) => <PictCard key={o.title} {...o} />)}
                </div>
            </Section> */}

            {/* ===== THE COMPLETE PLATFORM ===== */}
            <Section tint="light" id="solutions" labelledBy="solutions-title">
                <SectionHeading
                    id="solutions-title"
                    eyebrow={L('Beyond energy')}
                    title={t('modules.title')}
                    sub={L('Energy is one part. The same building record runs maintenance, assets, permits, purchasing, a 3D digital twin and construction handover.')}
                />
                <div className={s.grid4} data-anim-stagger="rise">
                    {solutions
                        .filter((sol) => [
                            'cafm-software',
                            'iot-energy-management',
                            'asset-management',
                            'vendor-management',
                            'smart-building-management',
                            'digital-twin',
                            'ai-agents',
                            'construction-to-operations',
                        ].includes(sol.slug))
                        .map((sol) => <SolutionCard key={sol.slug} slug={sol.slug} />)}
                </div>
            </Section>

            {/* ===== INDUSTRIES ===== */}
            <Section id="industries" labelledBy="industries-title">
                <SectionHeading
                    id="industries-title"
                    eyebrow={L('Industries we serve')}
                    title={t('industries_section.title')}
                    sub={t('industries_section.subtitle')}
                />
                <div className={s.grid3} data-anim-stagger="rise">
                    {industries.map((ind) => {
                        const st = L(INDUSTRY_STORIES[ind.slug]);
                        return (
                            <PhotoCard
                                key={ind.slug}
                                photo={L(INDUSTRY_PHOTOS[ind.slug])}
                                pictogram={INDUSTRY_PICTOGRAM[ind.slug]}
                                tone={st.tone}
                                title={st.name}
                                desc={L(INDUSTRY_ENERGY[ind.slug])}
                                href={`/industries/${ind.slug}`}
                                linkLabel={L('Learn more about {name}', { name: st.name })}
                            />
                        );
                    })}
                </div>
                <div className={s.centerRow}>
                    <Link href="/industries" className="btn btn-outline">{L('Explore all industries')}</Link>
                </div>
            </Section>

            {/* ===== WHY FUSIONECO ===== */}
            <Section tint="light" id="why-us" labelledBy="why-title">
                <SectionHeading
                    id="why-title"
                    eyebrow={L('Why FusionEco')}
                    title={L('Built for facilities in the')}
                    accent={L('Middle East')}
                    sub={L('FusionEco is purpose-built for the regulatory and operational requirements of the GCC market.')}
                />
                <div className={s.grid3} data-anim-stagger="pop">
                    <PictCard pictogram="people" tone="teal" title={L('Native Arabic & English Support')} desc={L('Fully bilingual interface and reporting system. Perfect for diverse teams and local regulatory compliance.')} />
                    <PictCard pictogram="report" tone="amber" title={L('GCC Compliance Ready')} desc={L('Built-in support for UAE VAT, KSA E-Invoicing, SIRA protocols, and Estidama environmental standards.')} />
                    <PictCard pictogram="nodes" tone="indigo" title={L('Local Expertise & Hosting')} desc={L('Data hosted locally in the UAE and KSA ensures absolute data sovereignty. Support teams based in Dubai and Riyadh.')} />
                </div>
                <div className={s.mt24}>
                    <Outcomes items={L(KEY_POINTS)} />
                </div>
            </Section>

            {/* ===== FAQ + CTA ===== */}
            <FaqCards title={t("faq.title")} faqs={faqs} tint="plain" sub={L('Everything you need to know about CAFM software and smart facility management.')} />

            <CtaBand
                eyebrow={L('Talk to the FusionEco team')}
                title={L('Turn your building’s energy data into value')}
                sub={L("See how FusionEco can turn your building's energy data into measurable operational value.")}
                primary={{ href: '/book-demo', label: L('Book a Demo') }}
                secondary={{ href: '/solutions', label: L('Explore FusionEco') }}
            />
        </div>
    );
}
