import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import { industries } from '@/data/industries';
import { INDUSTRY_STORIES, MODULE_LINKS } from '@/data/stories';
import { KEY_POINTS } from '@/data/platform';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import Pictogram, { INDUSTRY_PICTOGRAM } from '@/components/Pictogram';
import {
    PageHero, HeroActions, Section, SectionHeading, Outcomes, CtaBand, JsonLd, ProductShot, siteStyles as s,
} from '@/components/site';
import styles from './industries.module.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return buildMetadata({
        path: '/industries',
        locale,
        title: 'CAFM Software by Industry — Real Estate, Malls, Healthcare, Hotels, Government | FusionEco',
        description: 'See how FusionEco CAFM and smart building software solves facility challenges for commercial real estate, shopping malls, hospitals, hotels, government facilities and FM companies.',
    });
}

export default async function IndustriesIndexPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries' },
    ];

    const itemList = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Industries served by FusionEco',
        itemListElement: industries.map((ind, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: INDUSTRY_STORIES[ind.slug].name,
            url: absoluteUrl(`/industries/${ind.slug}`, locale),
        })),
    };

    return (
        <>
            <JsonLd data={itemList} />

            <PageHero
                locale={locale}
                crumbs={crumbs}
                eyebrow="Industries we serve"
                title={<>Every facility type. <em>One operational view.</em></>}
                lead="Purpose-built solutions for the industries that power the Middle East economy — each starting from the operational problems that sector actually faces."
                actions={<HeroActions secondary={{ href: '#industries', label: 'Find your industry' }} />}
                chips={industries.map((i) => INDUSTRY_STORIES[i.slug].name)}
            />

            <Section id="industries" labelledBy="industries-title">
                <SectionHeading
                    id="industries-title"
                    eyebrow="Industry solutions"
                    title="Operational problems first."
                    accent="Technology where it adds value."
                    sub="Each industry card shows the main challenge, how FusionEco answers it, and the modules involved."
                />
                <div className={styles.list} data-anim-stagger="rise">
                    {industries.map((ind, idx) => {
                        const st = INDUSTRY_STORIES[ind.slug];
                        return (
                            <article key={ind.slug} className={`${styles.row} tone-${st.tone}`} aria-labelledby={`ind-${ind.slug}`}>
                                <div className={styles.rowShot}>
                                    <ProductShot shot={st.shot} chrome={false} sizes="(max-width: 959px) 100vw, 480px" />
                                </div>
                                <div className={styles.rowBody}>
                                    <div className={styles.rowHead}>
                                        <span className={styles.rowIcon}><Pictogram name={INDUSTRY_PICTOGRAM[ind.slug]} size={30} /></span>
                                        <span className={styles.rowIndex} aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>
                                    </div>
                                    <h3 id={`ind-${ind.slug}`}>{st.name}</h3>
                                    <p>{ind.description}</p>
                                    <dl className={styles.pair}>
                                        <div className={styles.pairProblem}>
                                            <dt>Challenge</dt>
                                            <dd>{ind.painPoints[0]}</dd>
                                        </div>
                                        <div className={styles.pairSolution}>
                                            <dt>FusionEco answer</dt>
                                            <dd>{ind.solutions[0]}</dd>
                                        </div>
                                    </dl>
                                    <ul className={s.moduleChips} aria-label="Relevant modules">
                                        {ind.modules.map((m) => (
                                            <li key={m}>
                                                {MODULE_LINKS[m] ? <Link href={MODULE_LINKS[m]} className={s.moduleChip}>{m}</Link> : <span className={s.moduleChip}>{m}</span>}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href={`/industries/${ind.slug}`} className={`btn btn-primary btn-sm ${styles.rowCta}`}>
                                        FusionEco for {st.name}
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </Section>

            <Section tint="dark" id="benefits" labelledBy="benefits-title">
                <SectionHeading id="benefits-title" eyebrow="Across every sector" title="The same platform value," accent="whatever you operate" />
                <Outcomes items={KEY_POINTS} />
            </Section>

            <CtaBand
                eyebrow="Discuss your industry use case"
                title="Talk through your operational priorities"
                sub="Tell us about your buildings, current systems and the problems you want solved — we will show the practical options for your sector."
            />
        </>
    );
}
