'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Enters as one piece: everything inside (frame layers and image alike) rises, scales and fades in together once ~15% of
 * the block is in view. Unlike RevealImage there is no cover over the picture, so a frame around it never looks out of sync.
 */
export function RevealFrame({
    children,
    className,
    variant = 'rise',
}: {
    children: ReactNode;
    className?: string;
    /** `rise`: fade + lift. `wipe`: the project-page image reveal (halves wipe open in opposite directions while the block settles 1.1 → 1). */
    variant?: 'rise' | 'wipe';
}) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('in');
                    io.disconnect();
                }
            },
            { threshold: 0.15 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div ref={ref} className={cn(variant === 'wipe' ? 'reveal-wipe' : 'reveal-frame', className)}>
            {children}
        </div>
    );
}
