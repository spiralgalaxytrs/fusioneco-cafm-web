/**
 * HowItWorksStepper — one connected timeline for the "How it works" section.
 * Desktop: steps side by side on a gradient rail; mobile: a vertical rail. Pure CSS, no client JS.
 */
import Pictogram from '@/components/Pictogram';
import s from './HowItWorksStepper.module.css';

interface Step {
    title: string;
    desc: string;
    pictogram: string;
}

interface Props {
    steps: Step[];
    label: string;
}

export default function HowItWorksStepper({ steps, label }: Props) {
    return (
        <ol className={s.timeline} aria-label={label} data-anim-stagger="rise">
            {steps.map((step, i) => (
                <li key={step.title} className={s.step}>
                    <div className={s.node} aria-hidden="true">
                        <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div className={s.card}>
                        <span className={s.pict}><Pictogram name={step.pictogram} size={30} /></span>
                        <h3 className={s.title}>{step.title}</h3>
                        <p className={s.desc}>{step.desc}</p>
                    </div>
                </li>
            ))}
        </ol>
    );
}
