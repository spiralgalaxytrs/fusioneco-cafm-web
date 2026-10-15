import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import Image from 'next/image';
import { industries, INDUSTRY_PHOTOS } from '@/data/industries';
import { INDUSTRY_STORIES, MODULE_LINKS } from '@/data/stories';
import { KEY_POINTS } from '@/data/platform';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { localizer } from '@/i18n/content';
import Pictogram, { INDUSTRY_PICTOGRAM } from '@/components/Pictogram';
import {
    PageHero, HeroActions, Section, SectionHeading, Outcomes, CtaBand, JsonLd, siteStyles as s,
} from '@/components/site';
import styles from './industries.module.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const L = localizer(locale);
    return buildMetadata({
        path: '/industries',
        locale,
        title: L('CAFM Software by Industry — Real Estate, Malls, Healthcare, Hotels, Government, Banks, Residential, Education | FusionEco'),
        description: L('See how FusionEco CAFM and smart building software solves facility challenges for commercial real estate, shopping malls, hospitals, hotels, government facilities, FM companies, banks, residential communities and educational institutions.'),
    });
}

export default async function IndustriesIndexPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const L = localizer(locale);

    const crumbs = [
        { name: L('Home'), path: '/' },
        { name: L('Industries'), path: '/industries' },
    ];

    const itemList = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: L('Industries served by FusionEco'),
        itemListElement: industries.map((ind, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: L(INDUSTRY_STORIES[ind.slug].name),
            url: absoluteUrl(`/industries/${ind.slug}`, locale),
        })),
    };

    return (
        <>
            <JsonLd data={itemList} />

            <PageHero
                locale={locale}
                crumbs={crumbs}
                eyebrow={L('Industries we serve')}
                title={<>{L('Every facility type.')} <em>{L('One operational view.')}</em></>}
                lead={L('Purpose-built solutions for the industries that power the Middle East economy — each starting from the operational problems that sector actually faces.')}
                actions={<HeroActions secondary={{ href: '#industries', label: L('Find your industry') }} />}
                chips={industries.map((i) => L(INDUSTRY_STORIES[i.slug].name))}
            />

            <Section id="industries" labelledBy="industries-title">
                <SectionHeading
                    id="industries-title"
                    eyebrow={L('Industry solutions')}
                    title={L('Operational problems first.')}
                    accent={L('Technology where it adds value.')}
                    sub={L('Each industry card shows the main challenge, how FusionEco answers it, and the modules involved.')}
                />
                <div className={styles.list} data-anim-stagger="rise">
                    {industries.map((raw, idx) => {
                        const ind = L(raw);
                        const st = L(INDUSTRY_STORIES[raw.slug]);
                        return (
                            <article key={ind.slug} className={`${styles.row} tone-${st.tone}`} aria-labelledby={`ind-${ind.slug}`}>
                                <div className={styles.rowShot}>
                                    <div className={styles.rowPhoto}>
                                        <Image src={INDUSTRY_PHOTOS[raw.slug].src} alt={L(INDUSTRY_PHOTOS[raw.slug].alt)} fill sizes="(max-width: 959px) 100vw, 480px" />
                                    </div>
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
                                            <dt>{L('Challenge')}</dt>
                                            <dd>{ind.painPoints[0]}</dd>
                                        </div>
                                        <div className={styles.pairSolution}>
                                            <dt>{L('FusionEco answer')}</dt>
                                            <dd>{ind.solutions[0]}</dd>
                                        </div>
                                    </dl>
                                    <ul className={s.moduleChips} aria-label={L('Relevant modules')}>
                                        {raw.modules.map((m) => (
                                            <li key={m}>
                                                {MODULE_LINKS[m] ? <Link href={MODULE_LINKS[m]} className={s.moduleChip}>{L(m)}</Link> : <span className={s.moduleChip}>{L(m)}</span>}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href={`/industries/${ind.slug}`} className={`btn btn-primary btn-sm ${styles.rowCta}`}>
                                        {L('FusionEco for {name}', { name: st.name })}
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </Section>

            <Section tint="dark" id="benefits" labelledBy="benefits-title">
                <SectionHeading id="benefits-title" eyebrow={L('Across every sector')} title={L('The same platform value,')} accent={L('whatever you operate')} />
                <Outcomes items={L(KEY_POINTS)} />
            </Section>

            <CtaBand
                eyebrow={L('Discuss your industry use case')}
                title={L('Talk through your operational priorities')}
                sub={L('Tell us about your buildings, current systems and the problems you want solved — we will show the practical options for your sector.')}
            />
        </>
    );
}
