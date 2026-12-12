'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Template ".portfolio-content-vh": above 991px a tall block holds a sticky
 * panel whose card row slides horizontally, linked to scroll (the template's
 * IX2 scroll action moves `.portfolio-inner-ticker` 0 → -95vw). The block
 * height is derived from the real travel distance so every card is reached.
 * At 991px and below the row becomes a normal 2/1-column grid (CSS only).
 */
export function PortfolioRail({ children, header }: { children: ReactNode; header: ReactNode }) {
    const block = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const blockEl = block.current;
        const trackEl = track.current;
        if (!blockEl || !trackEl) return;
        const mq = window.matchMedia('(min-width: 992px)');
        let travel = 0;
        let raf = 0;

        const update = () => {
            raf = 0;
            if (!mq.matches) return;
            const top = blockEl.getBoundingClientRect().top;
            const p = travel > 0 ? Math.min(1, Math.max(0, (100 - top) / travel)) : 0;
            trackEl.style.transform = `translate3d(${-p * travel}px,0,0)`;
        };
        const measure = () => {
            if (!mq.matches) {
                blockEl.style.height = '';
                trackEl.style.transform = '';
                return;
            }
            travel = Math.max(0, trackEl.scrollWidth - window.innerWidth);
            blockEl.style.height = `${travel + window.innerHeight}px`;
            update();
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        measure();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', measure);
        mq.addEventListener('change', measure);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', measure);
            mq.removeEventListener('change', measure);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div ref={block} className='min-[992px]:h-[250vh]'>
            <div className='min-[992px]:sticky min-[992px]:top-[100px]'>
                {header}
                <div className='min-[992px]:overflow-hidden'>
                    <div
                        ref={track}
                        className='grid grid-cols-2 gap-x-[10px] gap-y-[30px] px-[15px] will-change-transform max-[768px]:grid-cols-1 max-[768px]:gap-y-6 max-[480px]:px-[10px] min-[992px]:flex min-[992px]:w-max min-[992px]:gap-0 min-[992px]:px-0'
                    >
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
