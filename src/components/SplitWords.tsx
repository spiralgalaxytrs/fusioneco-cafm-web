import { Fragment } from 'react';

/**
 * Renders text as word spans for the `data-anim="words"` heading reveal
 * (components/ScrollAnimations.tsx). Server-safe; the text content is unchanged.
 */
export default function SplitWords({ text }: { text: string }) {
    const words = text.split(' ');
    return (
        <>
            {words.map((word, i) => (
                <Fragment key={i}>
                    <span data-anim-word>{word}</span>
                    {i < words.length - 1 ? ' ' : null}
                </Fragment>
            ))}
        </>
    );
}
