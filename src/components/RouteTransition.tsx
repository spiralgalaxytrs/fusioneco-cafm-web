'use client';

/**
 * Motion page transitions for a route segment (used by the solutions layout).
 *
 * - Exit: the outgoing page fades/lifts out while the router context is frozen, so it keeps
 *   rendering its own content until the animation ends; then Next mounts the new page.
 * - Enter: the page container fades in, then hero items marked `data-pt` stagger in.
 *
 * Division of labour with GSAP: Motion only touches the page container and the hero
 * (`data-pt`) — content that is on screen when the page appears. ScrollAnimations leaves
 * on-screen content alone and owns everything below the fold, so the two never animate
 * the same element.
 *
 * First page load is not animated by Motion (the server-rendered hero uses its CSS intro);
 * `data-pt-active` is only rendered on client-side navigations and switches that intro off.
 */
import { useContext, useLayoutEffect, useEffect, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, stagger, useAnimate, usePresence, useReducedMotion } from 'motion/react';
import { LayoutRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime';

const EASE = [0.16, 1, 0.3, 1] as const;
const noop = () => () => {};

// Back/forward keeps the browser's scroll restoration; only push navigations reset to the top.
let popNavigation = false;
if (typeof window !== 'undefined') window.addEventListener('popstate', () => (popNavigation = true));

/** Keeps the outgoing page rendering its own route while it animates out. */
function FrozenRouter({ children }: { children: React.ReactNode }) {
    const context = useContext(LayoutRouterContext);
    const [frozen] = useState(context);
    return <LayoutRouterContext.Provider value={frozen}>{children}</LayoutRouterContext.Provider>;
}

function PageShell({ children }: { children: React.ReactNode }) {
    const [isPresent, safeToRemove] = usePresence();
    const [scope, animate] = useAnimate<HTMLDivElement>();
    const reduce = useReducedMotion();
    // false while hydrating server HTML, true when mounted by a client-side navigation
    const clientNav = useSyncExternalStore(noop, () => true, () => false);

    // enter — layout effect so the first painted frame is already the start state
    useLayoutEffect(() => {
        if (!clientNav) return;
        // Next's own scroll-to-top ran while the old page was still animating out
        if (!popNavigation && !window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
        popNavigation = false;
        if (reduce || !scope.current) return;
        animate(scope.current, { opacity: [0, 1], y: [18, 0] }, { duration: 0.45, ease: EASE });
        const items = scope.current.querySelectorAll('[data-pt]');
        if (items.length) {
            animate(items, { opacity: [0, 1], y: [22, 0] }, { duration: 0.6, ease: EASE, delay: stagger(0.06, { startDelay: 0.12 }) });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // exit
    useEffect(() => {
        if (isPresent) return;
        if (reduce || !scope.current) {
            safeToRemove?.();
            return;
        }
        animate(scope.current, { opacity: 0, y: -14 }, { duration: 0.25, ease: 'easeIn' }).then(() => safeToRemove?.());
    }, [isPresent, reduce, animate, scope, safeToRemove]);

    return (
        <div ref={scope} data-pt-active={clientNav ? '' : undefined}>
            {children}
        </div>
    );
}

export default function RouteTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    return (
        <AnimatePresence mode="wait" initial={false}>
            <PageShell key={pathname}>
                <FrozenRouter>{children}</FrozenRouter>
            </PageShell>
        </AnimatePresence>
    );
}
