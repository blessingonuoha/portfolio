'use client';

import { useEffect, useRef, type ReactNode } from 'react';

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Scroll-linked stagger: each direct child fades and rises in as it travels up
 * from the bottom of the viewport, so rows land one after another as you scroll
 * (the animation is tied to scroll position, not to a one-shot trigger).
 * Reduced motion shows everything as-is.
 */
export function StaggerIn({ children, className }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const kids = Array.from(el.children) as HTMLElement[];
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        // Scroll sets a target per row; a damped loop eases each row toward it,
        // so the motion stays fluid even when scrolling is jumpy.
        const target = kids.map(() => 0);
        const cur = kids.map(() => 0);
        let raf = 0;

        const measure = () => {
            const vh = window.innerHeight;
            kids.forEach((k, i) => {
                const top = k.getBoundingClientRect().top;
                // 0 when the row's top is at 80% of the viewport, 1 once it has risen to 52%
                target[i] = clamp((vh * 0.8 - top) / (vh * 0.28));
            });
        };
        const paint = () => {
            raf = 0;
            let moving = false;
            kids.forEach((k, i) => {
                const d = target[i] - cur[i];
                if (Math.abs(d) > 0.001) {
                    cur[i] += d * 0.1;
                    moving = true;
                } else cur[i] = target[i];
                const e = 1 - (1 - cur[i]) ** 3;
                k.style.opacity = String(e);
                k.style.transform = `translate3d(0, ${(1 - e) * 56}px, 0)`;
            });
            if (moving) raf = requestAnimationFrame(paint);
        };
        const schedule = () => {
            measure();
            if (!raf) raf = requestAnimationFrame(paint);
        };

        measure();
        cur.forEach((_, i) => (cur[i] = target[i]));
        paint();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            if (raf) cancelAnimationFrame(raf);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            kids.forEach((k) => {
                k.style.opacity = '';
                k.style.transform = '';
            });
        };
    }, []);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}
