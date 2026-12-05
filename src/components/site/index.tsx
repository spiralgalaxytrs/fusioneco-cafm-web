/**
 * Shared, server-rendered page building blocks. Every page composes these, so the whole site
 * follows one layout system: dark hero (+ breadcrumb bar) → context/problem → core content →
 * visuals → benefits → CTA. Scroll reveals are declared with data-anim attributes and run by
 * components/ScrollAnimations.tsx; nothing here ships client JavaScript.
 */
import { Fragment, type ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { localizer } from '@/i18n/content';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { IconArrowRight, IconChevronDown } from '@/components/Icons';
import SplitWords from '@/components/SplitWords';
import { getIcon } from '@/utils/iconMap';
import { breadcrumbSchema } from '@/lib/seo';
import { SHOTS, type ShotKey, type Tone } from '@/data/platform';
import { SOLUTION_STORIES, INDUSTRY_STORIES } from '@/data/stories';
import { getSolutionBySlug } from '@/data/solutions';
import { getIndustryBySlug } from '@/data/industries';
import Pictogram, { SOLUTION_PICTOGRAM, INDUSTRY_PICTOGRAM } from '@/components/Pictogram';
import ProductVisual from './ProductVisual';
import s from './Site.module.css';

export { s as siteStyles };

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(' ');
const toneClass = (tone?: Tone) => (tone ? `tone-${tone}` : undefined);

export function JsonLd({ data }: { data: object | object[] }) {
    const list = Array.isArray(data) ? data : [data];
    return (
        <>
            {list.map((d, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
            ))}
        </>
    );
}

/* ---------- Breadcrumbs (visible trail + BreadcrumbList schema) ---------- */

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, locale }: { items: Crumb[]; locale: string }) {
    return (
        <div className={s.crumbBar}>
            <JsonLd data={breadcrumbSchema(items, locale)} />
            <nav className="container" aria-label="Breadcrumb">
                <ol className={s.crumbs}>
                    {items.map((c, i) => {
                        const last = i === items.length - 1;
                        return (
                            <Fragment key={c.path}>
                                <li>
                                    {last ? (
                                        <span className={s.crumbCurrent} aria-current="page">{c.name}</span>
                                    ) : (
                                        <Link href={c.path}>{c.name}</Link>
                                    )}
                                </li>
                                {!last && <li className={s.crumbSep} aria-hidden="true">›</li>}
                            </Fragment>
                        );
                    })}
                </ol>
            </nav>
        </div>
    );
}

/* ---------- Hero ---------- */

type HeroProps = {
    crumbs?: Crumb[];
    locale: string;
    eyebrow?: string;
    title: ReactNode;
    lead?: ReactNode;
    chips?: string[];
    actions?: ReactNode;
    visual?: ReactNode;
    strip?: { label: string; value: string }[];
    after?: ReactNode;
    /** Extra content under the actions (e.g. an icon row). */
    extra?: ReactNode;
    center?: boolean;
};

export function PageHero({ crumbs, locale, eyebrow, title, lead, chips, actions, visual, strip, after, extra, center }: HeroProps) {
    const L = localizer(locale);
    return (
        <section className={cx(s.dark, s.hero, 'on-dark')}>
            {crumbs && <Breadcrumbs items={crumbs} locale={locale} />}
            <div className={cx('container', s.heroInner, (center || !visual) && s.heroInnerCenter)}>
                <div className={s.heroCopy} data-anim-hero data-hero-intro>
                    {eyebrow && <span className={cx(s.pill, s.pillDark)} data-pt>{eyebrow}</span>}
                    <h1 className={s.heroTitle} data-pt>{title}</h1>
                    {lead && <p className={s.heroLead} data-pt>{lead}</p>}
                    {chips && chips.length > 0 && (
                        <ul className={s.chips} data-pt aria-label={L('Highlights')}>
                            {chips.map((c) => <li key={c} className={s.chipDark}>{c}</li>)}
                        </ul>
                    )}
                    {actions && <div className={s.actions} data-pt>{actions}</div>}
                    {extra}
                </div>
                {visual && <div className={s.heroVisual} data-hero-visual data-pt>{visual}</div>}
            </div>
            {strip && strip.length > 0 && (
                <div className={s.heroStrip}>
                    <dl className={cx('container', s.heroStripInner)}>
                        {strip.map((it) => (
                            <div key={it.label} className={s.heroStripItem}>
                                <dt>{it.label}</dt>
                                <dd><strong>{it.value}</strong></dd>
                            </div>
                        ))}
                    </dl>
                </div>
            )}
            {after}
        </section>
    );
}

/** Standard hero CTA pair: primary demo + secondary ghost link. */
export function HeroActions({ primary, secondary }: { primary?: { href: string; label: string }; secondary?: { href: string; label: string } }) {
    const L = localizer(useLocale());
    primary ??= { href: '/book-demo', label: L('Book a Free Demo') };
    return (
        <>
            <Link href={primary.href} className="btn btn-accent btn-lg">
                {primary.label} <IconArrowRight size={18} />
            </Link>
            {secondary && (
                <Link href={secondary.href} className={s.btnGhostDark}>
                    {secondary.label}
                </Link>
            )}
        </>
    );
}

/* ---------- Section + heading ---------- */

type SectionProps = {
    id?: string;
    tint?: 'light' | 'warm' | 'dark';
    children: ReactNode;
    className?: string;
    labelledBy?: string;
};

export function Section({ id, tint, children, className, labelledBy }: SectionProps) {
    return (
        <section
            id={id}
            aria-labelledby={labelledBy}
            className={cx(s.section, tint === 'light' && s.sectionTint, tint === 'warm' && s.sectionWarm, tint === 'dark' && cx(s.dark, 'on-dark'), className)}
        >
            <div className="container">{children}</div>
        </section>
    );
}

type HeadingProps = {
    id?: string;
    eyebrow?: string;
    title: string;
    accent?: string;
    sub?: ReactNode;
    align?: 'center' | 'start';
    tone?: Tone;
    as?: 'h2' | 'h3';
};

export function SectionHeading({ id, eyebrow, title, accent, sub, align = 'center', tone, as: Tag = 'h2' }: HeadingProps) {
    return (
        <div className={cx(s.heading, align === 'center' && s.headingCenter, toneClass(tone))}>
            {eyebrow && <span className={s.pill} data-anim="fade-in">{eyebrow}</span>}
            <Tag id={id} className={s.headingTitle} data-anim="fade-up">
                {title}
                {accent && (
                    <>
                        {' '}
                        <span className={s.accent}>{accent}</span>
                    </>
                )}
            </Tag>
            {sub && <p className={s.headingSub} data-anim="fade-up" data-anim-delay="0.1">{sub}</p>}
        </div>
    );
}

/* ---------- Icons, cards ---------- */

export function ToneIcon({ icon, tone, size = 22, small, onDark }: { icon: string; tone?: Tone; size?: number; small?: boolean; onDark?: boolean }) {
    return (
        <span className={cx(s.icon, small && s.iconSm, onDark && s.iconOnDark, toneClass(tone))} aria-hidden="true">
            {getIcon(icon, size)}
        </span>
    );
}

type FeatureCardProps = {
    icon?: string;
    tone?: Tone;
    title: string;
    desc?: ReactNode;
    href?: string;
    linkLabel?: string;
    topBorder?: boolean;
    inline?: boolean;
    dark?: boolean;
    children?: ReactNode;
    headingLevel?: 'h3' | 'h4';
};

export function FeatureCard({ icon, tone, title, desc, href, linkLabel, topBorder, inline, dark, children, headingLevel: H = 'h3' }: FeatureCardProps) {
    const body = (
        <>
            {inline ? (
                <div className={s.cardHead}>
                    {icon && <ToneIcon icon={icon} tone={tone} small size={18} onDark={dark} />}
                    <H>{title}</H>
                </div>
            ) : (
                <>
                    {icon && <ToneIcon icon={icon} tone={tone} onDark={dark} />}
                    <H>{title}</H>
                </>
            )}
            {desc && <p>{desc}</p>}
            {children}
            {href && linkLabel && (
                <span className={s.cardLink}>
                    {linkLabel} <IconArrowRight size={14} />
                </span>
            )}
        </>
    );
    const className = cx(s.card, topBorder && s.cardTop, dark && s.cardDark, toneClass(tone));
    return href ? <Link href={href} className={className}>{body}</Link> : <div className={className}>{body}</div>;
}

/* ---------- Solution card: what it is · problem it solves · value ---------- */

export function SolutionCard({ slug, headingLevel: H = 'h3', compact, tag }: { slug: string; headingLevel?: 'h3' | 'h4'; compact?: boolean; tag?: string }) {
    const L = localizer(useLocale());
    const sol = getSolutionBySlug(slug);
    const st = SOLUTION_STORIES[slug] && L(SOLUTION_STORIES[slug]);
    if (!sol || !st) return null;
    return (
        <Link href={`/solutions/${slug}`} className={cx(s.card, s.solCard, toneClass(st.tone))}>
            <span className={s.pict}><Pictogram name={SOLUTION_PICTOGRAM[slug]} /></span>
            {tag && <span className={s.solTag}>{tag}</span>}
            <H>{st.name}</H>
            <p>{st.summary}</p>
            {!compact && (
                <dl className={s.solMeta}>
                    <div className={s.solProblem}>
                        <dt>{L('Solves')}</dt>
                        <dd>{st.challengePoints[0]}</dd>
                    </div>
                    <div className={s.solValue}>
                        <dt>{L('Value')}</dt>
                        <dd>{st.outcomes[0].title} — {st.outcomes[0].desc}</dd>
                    </div>
                </dl>
            )}
            <span className={s.cardLink}>
                {L('Explore {name}', { name: st.name })} <IconArrowRight size={14} />
            </span>
        </Link>
    );
}

/* ---------- Industry card: image · industry challenge · FusionEco answer · modules ---------- */

export function IndustryCard({ slug, pair = 0 }: { slug: string; pair?: number }) {
    const L = localizer(useLocale());
    const raw = getIndustryBySlug(slug);
    const ind = raw && L(raw);
    const st = INDUSTRY_STORIES[slug] && L(INDUSTRY_STORIES[slug]);
    if (!ind || !st) return null;
    const i = Math.max(0, Math.min(pair, ind.painPoints.length - 1));
    return (
        <Link href={`/industries/${slug}`} className={cx(s.card, s.mediaCard, toneClass(st.tone))}>
            <div className={s.mediaThumb}>
                <ProductVisual shot={L(SHOTS[st.shot])} tone={st.tone} />
            </div>
            <div className={s.mediaBody}>
                <div className={s.cardHead}>
                    <span className={s.pictSm}><Pictogram name={INDUSTRY_PICTOGRAM[slug]} size={26} /></span>
                    <h3>{st.name}</h3>
                </div>
                <dl className={s.solMeta}>
                    <div className={s.solProblem}>
                        <dt>{L('Challenge')}</dt>
                        <dd>{ind.painPoints[i]}</dd>
                    </div>
                    <div className={s.solValue}>
                        <dt>{L('Answer')}</dt>
                        <dd>{ind.solutions[i]}</dd>
                    </div>
                </dl>
                <ul className={s.moduleChips} aria-label={L('Modules for {name}', { name: st.name })}>
                    {ind.modules.slice(0, 3).map((m) => <li key={m} className={s.moduleChip}>{m}</li>)}
                </ul>
                <span className={s.cardLink}>{L('CAFM for {name}', { name: st.name })} <IconArrowRight size={14} /></span>
            </div>
        </Link>
    );
}

/* ---------- Pictogram card (capabilities, problems, outcomes) ---------- */

export function PictCard({ pictogram, title, desc, href, linkLabel, tone, headingLevel: H = 'h3', variant }: { pictogram: string; title: string; desc?: ReactNode; href?: string; linkLabel?: string; tone?: Tone; headingLevel?: 'h3' | 'h4'; variant?: 'problem' | 'plain' }) {
    const body = (
        <>
            <span className={s.pict}><Pictogram name={pictogram} tone={tone} /></span>
            <H>{title}</H>
            {desc && <p>{desc}</p>}
            {href && linkLabel && <span className={s.cardLink}>{linkLabel} <IconArrowRight size={14} /></span>}
        </>
    );
    const className = cx(s.card, s.pictCard, variant === 'problem' && s.pictProblem, toneClass(tone));
    return href ? <Link href={href} className={className}>{body}</Link> : <div className={className}>{body}</div>;
}

/* ---------- Value chain / step process with animated connectors ---------- */

export function StepChain({ steps, numbered = true, label, highlightLast }: { steps: { title: string; desc: string; pictogram: string }[]; numbered?: boolean; label: string; highlightLast?: boolean }) {
    return (
        <ol className={s.chain} aria-label={label} data-anim-stagger="rise">
            {steps.map((st, i) => (
                <li key={st.title} className={cx(s.chainStep, highlightLast && i === steps.length - 1 && s.chainStepHi)}>
                    <span className={s.chainPict}><Pictogram name={st.pictogram} size={30} /></span>
                    {numbered && <span className={s.chainNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
                    <strong>{st.title}</strong>
                    <span className={s.chainDesc}>{st.desc}</span>
                    {i < steps.length - 1 && <span className={s.chainLink} aria-hidden="true" />}
                </li>
            ))}
        </ol>
    );
}

/* ---------- Connected architecture ---------- */

export function Architecture({ nodes }: { nodes: { title: string; items: string[]; pictogram: string; platform?: boolean }[] }) {
    const L = localizer(useLocale());
    return (
        <ol className={s.arch} aria-label={L('Connected energy architecture')} data-anim-stagger="rise">
            {nodes.map((n, i) => (
                <li key={n.title} className={cx(s.archNode, n.platform && s.archPlatform)}>
                    <span className={s.archPict}><Pictogram name={n.pictogram} size={28} /></span>
                    <strong>{n.title}</strong>
                    <ul>
                        {n.items.map((it) => <li key={it}>{it}</li>)}
                    </ul>
                    {i < nodes.length - 1 && <span className={s.archLink} aria-hidden="true" />}
                </li>
            ))}
        </ol>
    );
}

/* ---------- Product visual (original illustration in a device frame — never a real screen) ---------- */

export function ProductShot({ shot, chrome = true, parallax, tone, caption }: { shot: ShotKey; chrome?: boolean; parallax?: boolean; tone?: Tone; caption?: boolean }) {
    const visual = localizer(useLocale())(SHOTS[shot]);
    return (
        <figure className={s.shot}>
            <div className={s.shotFrame}>
                {chrome && <div className={s.shotBar} aria-hidden="true"><span /><span /><span /></div>}
                <div className={s.shotImgWrap}>
                    <ProductVisual shot={visual} tone={tone} parallax={parallax} />
                </div>
            </div>
            {caption && <figcaption className={s.shotCaption}>{visual.caption}</figcaption>}
        </figure>
    );
}

/* ---------- Flow chain ---------- */

export function FlowChain({ steps, tone, numbered = true, label }: { steps: { title: string; desc?: string }[]; tone?: Tone; numbered?: boolean; label?: string }) {
    return (
        <ol className={cx(s.flow, toneClass(tone))} aria-label={label} data-anim-stagger="rise">
            {steps.map((st, i) => (
                <Fragment key={st.title}>
                    <li className={s.flowStep}>
                        {numbered && <span className={s.flowNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
                        <strong>{st.title}</strong>
                        {st.desc && <span>{st.desc}</span>}
                    </li>
                    {i < steps.length - 1 && (
                        <li className={s.flowArrow} aria-hidden="true"><IconArrowRight size={16} /></li>
                    )}
                </Fragment>
            ))}
        </ol>
    );
}

/* ---------- Checklist ---------- */

export function Checklist({ items, tone }: { items: string[]; tone?: Tone }) {
    return (
        <ul className={cx(s.checklist, toneClass(tone))} data-anim-stagger="slide">
            {items.map((it) => (
                <li key={it}><span className={s.checkDot} aria-hidden="true">{getIcon('check', 13)}</span><span>{it}</span></li>
            ))}
        </ul>
    );
}

/* ---------- Quote ("In practice") ---------- */

export function InPractice({ role, text, tone }: { role?: string; text: string; tone?: Tone }) {
    const L = localizer(useLocale());
    role ??= L('In practice');
    return (
        <blockquote className={cx(s.quote, toneClass(tone))} data-anim="fade-up">
            <cite>{role}</cite>
            <p>{text}</p>
        </blockquote>
    );
}

/* ---------- Outcomes ---------- */

export function Outcomes({ items }: { items: { title: string; desc: string; tone: Tone }[] }) {
    return (
        <ul className={s.outcomes} data-anim-stagger="pop">
            {items.map((o) => (
                <li key={o.title} className={cx(s.outcome, toneClass(o.tone))}>
                    <strong>{o.title}</strong>
                    <span>{o.desc}</span>
                </li>
            ))}
        </ul>
    );
}

/* ---------- Problem → capability → result ---------- */

export function PathRows({ rows }: { rows: { problem: string; capability: string; result: string; href?: string; linkLabel?: string; tone: Tone }[] }) {
    const L = localizer(useLocale());
    return (
        <ol className={s.pathRows} data-anim-stagger="rise">
            {L(rows).map((r) => (
                <li key={r.problem} className={cx(s.pathRow, toneClass(r.tone))}>
                    <div className={cx(s.pathCell, s.pathProblem)}>
                        <small>{L('Problem')}</small>
                        <p>{r.problem}</p>
                    </div>
                    <span className={s.pathArrow} aria-hidden="true"><IconArrowRight size={18} /></span>
                    <div className={cx(s.pathCell, s.pathCapability)}>
                        <small>{L('FusionEco capability')}</small>
                        <p>{r.capability}</p>
                    </div>
                    <span className={s.pathArrow} aria-hidden="true"><IconArrowRight size={18} /></span>
                    <div className={cx(s.pathCell, s.pathResult)}>
                        <small>{L('Result')}</small>
                        <p>{r.result}</p>
                        {r.href && <Link href={r.href}>{r.linkLabel ?? L('See how it works')} →</Link>}
                    </div>
                </li>
            ))}
        </ol>
    );
}

/* ---------- Media card (product visual on top) ---------- */

export function MediaCard({ shot, tag, title, desc, href, linkLabel, tone, chips }: { shot: ShotKey; tag?: string; title: string; desc?: string; href: string; linkLabel: string; tone?: Tone; chips?: string[] }) {
    const visual = localizer(useLocale())(SHOTS[shot]);
    return (
        <Link href={href} className={cx(s.card, s.mediaCard, toneClass(tone))}>
            <div className={s.mediaThumb}>
                <ProductVisual shot={visual} tone={tone} />
            </div>
            <div className={s.mediaBody}>
                {tag && <span className={s.mediaTag}>{tag}</span>}
                <h3>{title}</h3>
                {desc && <p>{desc}</p>}
                {chips && chips.length > 0 && (
                    <ul className={s.moduleChips} aria-label="Modules">
                        {chips.map((c) => <li key={c} className={s.moduleChip}>{c}</li>)}
                    </ul>
                )}
                <span className={s.cardLink}>{linkLabel} <IconArrowRight size={14} /></span>
            </div>
        </Link>
    );
}

/* ---------- Photo card (real photo on top, pictogram + copy below) ---------- */

export function PhotoCard({ photo, pictogram, title, desc, href, linkLabel, tone }: { photo: { src: string; alt: string }; pictogram: string; title: string; desc?: string; href: string; linkLabel: string; tone?: Tone }) {
    return (
        <Link href={href} className={cx(s.card, s.mediaCard, s.photoCard, toneClass(tone))}>
            <div className={s.mediaThumb}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px" />
            </div>
            <div className={s.mediaBody}>
                <div className={s.cardHead}>
                    <span className={s.pict}><Pictogram name={pictogram} tone={tone} /></span>
                </div>
                <h3>{title}</h3>
                {desc && <p>{desc}</p>}
                <span className={s.cardLink}>{linkLabel} <IconArrowRight size={14} /></span>
            </div>
        </Link>
    );
}

/* ---------- CTA ---------- */

export function CtaBand({
    eyebrow,
    title,
    sub,
    primary,
    secondary,
    trust,
    card,
}: {
    card?: boolean;
    eyebrow?: string;
    title: string;
    sub?: string;
    primary?: { href: string; label: string };
    secondary?: { href: string; label: string } | null;
    trust?: string[];
}) {
    const L = localizer(useLocale());
    eyebrow ??= L('Talk to the FusionEco team');
    primary ??= { href: '/book-demo', label: L('Book a Free Demo') };
    if (secondary === undefined) secondary = { href: '/contact', label: L('Contact Us') };
    trust ??= [L('Personalized walkthrough'), L('See your exact use case'), L('No commitment required')];
    const inner = (
        <div className={s.ctaInner} data-anim="panel">
            <span className={cx(s.pill, s.pillDark)}>{eyebrow}</span>
            <h2 id="cta-title" data-anim="words"><SplitWords text={title} /></h2>
            {sub && <p>{sub}</p>}
            <div className={s.actions}>
                <Link href={primary.href} className={s.btnWhite}>{primary.label} <IconArrowRight size={18} /></Link>
                {secondary && <Link href={secondary.href} className={s.btnGhostDark}>{secondary.label}</Link>}
            </div>
            {trust.length > 0 && (
                <ul className={s.ctaTrust}>
                    {trust.map((t) => <li key={t}>{t}</li>)}
                </ul>
            )}
        </div>
    );
    if (card) {
        // Rendered inside a host layout (homepage two-column band): no section/container of its own.
        return <div className={cx(s.cta, 'on-dark')} data-cta-card>{inner}</div>;
    }
    return (
        <section className={cx(s.dark, s.cta, 'on-dark')} aria-labelledby="cta-title">
            <div className="container">{inner}</div>
        </section>
    );
}

/* ---------- FAQ ---------- */

export function FaqCards({ title, faqs, sub, tint = 'light', bare }: { title: string; faqs: { q: string; a: string }[]; sub?: string; tint?: 'light' | 'plain'; bare?: boolean }) {
    const L = localizer(useLocale());
    if (!faqs.length) return null;
    const body = (
        <>
            <SectionHeading id="faq-title" eyebrow={L('Common questions')} title={title} sub={sub} align="start" />
            <div className={s.faqList} data-anim-stagger="rise">
                {faqs.map((f, i) => (
                    <details key={f.q} name="faq" className={s.faqItem} open={i === 0}>
                        <summary className={s.faqQ}>
                            <h3>{f.q}</h3>
                            <span className={s.faqChevron} aria-hidden="true"><IconChevronDown size={14} /></span>
                        </summary>
                        <p className={s.faqA}>{f.a}</p>
                    </details>
                ))}
            </div>
        </>
    );
    // `bare`: rendered inside a host layout (homepage two-column band) with no section/container of its own.
    if (bare) return <div id="faq" aria-labelledby="faq-title">{body}</div>;
    return (
        <Section tint={tint === 'light' ? 'light' : undefined} id="faq" labelledBy="faq-title">
            {body}
        </Section>
    );
}
