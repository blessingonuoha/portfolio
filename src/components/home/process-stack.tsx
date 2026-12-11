'use client';

import { Children, useEffect, useRef, type ReactNode } from 'react';

const TOP = 112; // sticky offset of the first card (below the navbar)
const STEP = 18; // each later card sticks a little lower, so the stack stays visible

/**
 * Stacking cards: every card sticks near the top while the next one slides up over
 * it; the covered card eases back (scale + dim), as on the reference's process section.
 * Layout is plain `position: sticky`, so reduced motion keeps the stack and skips the easing.
 */
export function ProcessStack({ children }: { children: ReactNode }) {
    const items = Children.toArray(children);
    const wraps = useRef<(HTMLDivElement | null)[]>([]);
    const inners = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let raf = 0;
        const update = () => {
            raf = 0;
            for (let i = 0; i < items.length - 1; i++) {
                const cur = wraps.current[i];
                const next = wraps.current[i + 1];
                const inner = inners.current[i];
                if (!cur || !next || !inner) continue;
                const h = cur.offsetHeight;
                // 0 while the next card is a full card-height below, 1 once it has landed on top
                const p = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - (TOP + i * STEP + STEP)) / h));
                inner.style.transform = `scale(${1 - p * 0.06})`;
                inner.style.filter = `brightness(${1 - p * 0.07})`; // not opacity: covered cards must stay opaque
            }
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [items.length]);

    return (
        <div className='flex w-full max-w-[610px] flex-col gap-6 pb-10 max-lg:max-w-full max-md:gap-4'>
            {items.map((child, i) => (
                <div
                    key={i}
                    ref={(el) => {
                        wraps.current[i] = el;
                    }}
                    className='sticky'
                    style={{ top: TOP + i * STEP }}
                >
                    <div
                        ref={(el) => {
                            inners.current[i] = el;
                        }}
                        className='origin-top shadow-[0_-18px_36px_-24px_rgba(20,20,20,0.35)] will-change-transform max-md:shadow-[0_-12px_24px_-18px_rgba(20,20,20,0.35)] rounded-[20px] max-md:rounded-xl'
                    >
                        {child}
                    </div>
                </div>
            ))}
        </div>
    );
}
