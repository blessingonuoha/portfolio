'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Template portfolio block: a 250vh section whose inner block is sticky
 * (top: 100px) while the card strip translates horizontally with scroll.
 * The strip only activates above 991px and with motion allowed; otherwise the
 * cards fall back to a normal 2-column / 1-column grid (pure CSS, no JS).
 */
export function PortfolioStrip({ header, children }: { header: ReactNode; children: ReactNode }) {
    const outer = useRef<HTMLDivElement>(null);
    const sticky = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const outerEl = outer.current;
        const stickyEl = sticky.current;
        const trackEl = track.current;
        if (!outerEl || !stickyEl || !trackEl) return;

        const wide = window.matchMedia('(min-width: 992px)');
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
        let raf = 0;

        const update = () => {
            raf = 0;
            if (!wide.matches || calm.matches) {
                trackEl.style.transform = '';
                return;
            }
            const travel = outerEl.offsetHeight - stickyEl.offsetHeight;
            const scrolled = -outerEl.getBoundingClientRect().top + 100;
            const progress = travel > 0 ? Math.min(1, Math.max(0, scrolled / travel)) : 0;
            const view = (trackEl.parentElement?.clientWidth ?? window.innerWidth) - 30;
            const max = Math.max(0, trackEl.offsetWidth - view);
            trackEl.style.transform = `translate3d(${-progress * max}px, 0, 0)`;
        };
        const schedule = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        wide.addEventListener('change', schedule);
        calm.addEventListener('change', schedule);
        return () => {
            if (raf) cancelAnimationFrame(raf);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            wide.removeEventListener('change', schedule);
            calm.removeEventListener('change', schedule);
        };
    }, []);

    return (
        <div ref={outer} className='min-[992px]:motion-safe:h-[250vh]'>
            <div ref={sticky} className='min-[992px]:motion-safe:sticky min-[992px]:motion-safe:top-[100px]'>
                <div className='container-r'>{header}</div>
                <div className='container-r min-[992px]:motion-safe:max-w-none min-[992px]:motion-safe:overflow-x-clip'>
                    <div
                        ref={track}
                        className='grid grid-cols-2 gap-x-6 gap-y-12 will-change-transform max-md:grid-cols-1 max-md:gap-y-8 min-[992px]:motion-safe:flex min-[992px]:motion-safe:w-max min-[992px]:motion-safe:gap-0'
                    >
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
