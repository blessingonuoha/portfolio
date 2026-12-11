'use client';

import { useEffect, useRef } from 'react';

/**
 * Hand-drawn zig-zag arrow laid over the About photo. It starts about 20% down
 * from the top and ends just above the head of the person it points at.
 * Coordinates are in a 1000 × 562.5 box that matches the 16:9 photo.
 */
export function PhotoArrow() {
    const ref = useRef<SVGSVGElement>(null);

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
            { threshold: 0.4 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const zigzag = 'M452 112 L556 138 L500 156 L590 176 L560 188 L592 200';
    return (
        <svg
            ref={ref}
            viewBox='0 0 1000 562.5'
            className='photo-arrow pointer-events-none absolute inset-0 z-[3] size-full'
            aria-hidden
            focusable='false'
        >
            <g fill='none' strokeLinecap='round' strokeLinejoin='round'>
                {/* white outline keeps the arrow readable on any part of the photo */}
                <path d={zigzag} pathLength={1} className='arrow-line' stroke='#ffffff' strokeWidth={15} />
                <path d={zigzag} pathLength={1} className='arrow-line' stroke='#ff5a1f' strokeWidth={7} />
                <g className='arrow-head' style={{ transformOrigin: '592px 214px', transformBox: 'view-box' }}>
                    <path d='M572 192 L592 218 L614 194' stroke='#ffffff' strokeWidth={15} />
                    <path d='M572 192 L592 218 L614 194' stroke='#ff5a1f' strokeWidth={7} />
                </g>
            </g>
        </svg>
    );
}
