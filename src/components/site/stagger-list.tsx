'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * One-shot stagger entrance: every `.stagger-item` inside rises and fades in the first time it is ~15% in view.
 * Items that become visible together cascade top → bottom, left → right, `step` ms apart (capped); items that scroll in later
 * start their own cascade. Works for plain lists, grids and for items inside a moving ticker. Styles: globals.css.
 * Reduced motion shows everything immediately.
 */
export function StaggerList({
    children,
    className,
    step = 80,
    as: Tag = 'ul',
    'aria-label': ariaLabel,
}: {
    children: ReactNode;
    className?: string;
    /** ms between consecutive items */
    step?: number;
    as?: ElementType;
    'aria-label'?: string;
}) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const seen = new WeakSet<Element>();
        const io = new IntersectionObserver(
            (entries) => {
                entries
                    .filter((e) => e.isIntersecting)
                    .map((e) => ({ k: e.target as HTMLElement, r: e.boundingClientRect }))
                    .sort((a, b) => Math.round(a.r.top) - Math.round(b.r.top) || a.r.left - b.r.left)
                    .forEach(({ k }, i) => {
                        k.style.setProperty('--stagger-delay', `${Math.min(i * step, 900)}ms`);
                        k.classList.add('in');
                        io.unobserve(k);
                    });
            },
            { threshold: 0.15 },
        );
        // Picks up items present now and any rendered later (e.g. a form that swaps back in after a "sent" message).
        const scan = () => {
            el.querySelectorAll<HTMLElement>('.stagger-item').forEach((k) => {
                if (seen.has(k)) return;
                seen.add(k);
                if (reduce) k.classList.add('in');
                else io.observe(k);
            });
        };
        scan();
        const mo = new MutationObserver(scan);
        mo.observe(el, { childList: true, subtree: true });
        return () => {
            io.disconnect();
            mo.disconnect();
        };
    }, [step]);

    return (
        <Tag ref={ref} aria-label={ariaLabel} className={cn('stagger-list', className)}>
            {children}
        </Tag>
    );
}
