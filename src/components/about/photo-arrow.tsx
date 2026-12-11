'use client';

import { useEffect, useRef } from 'react';

/**
 * Hand-drawn zig-zag arrow laid over the About photo. It starts near the top and ends
 * just above the head of the person it points at.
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

    // Traced from the hand-drawn sketch: a swoosh, one loop-the-loop, then down onto the target.
    const body = 'M562.3 78.1 C565.1 78.5 573.8 78.3 579.1 80.6 C584.4 82.9 590.4 87.1 594.0 91.8 C597.5 96.4 600.4 102.6 600.2 108.5 C600.0 114.4 596.5 122.8 592.7 127.1 C588.9 131.4 581.8 135.1 577.2 134.5 C572.7 134.0 567.0 128.2 565.4 124.0 C563.9 119.8 565.2 112.5 567.9 109.1 C570.6 105.7 577.2 103.1 581.6 103.5 C585.9 104.0 591.7 107.2 594.0 111.6 C596.2 116.0 595.8 123.5 595.2 130.2 C594.6 136.9 591.6 144.7 590.2 151.9 C588.9 159.1 587.8 168.3 587.1 173.6 C586.5 178.9 586.6 181.9 586.5 183.5';
    const head = 'M574.7 168.0 L586.5 184.8 L598.3 169.3';
    return (
        <svg
            ref={ref}
            viewBox='0 0 1000 562.5'
            className='photo-arrow pointer-events-none absolute inset-0 z-[3] size-full'
            aria-hidden
            focusable='false'
        >
            <g fill='none' strokeLinecap='round' strokeLinejoin='round'>
                {/* thin white outline keeps the arrow readable on any part of the photo */}
                <path d={body} pathLength={1} className='arrow-line' stroke='#ffffff' strokeWidth={9} />
                <path d={head} pathLength={1} className='arrow-head' stroke='#ffffff' strokeWidth={9} />
                <path d={body} pathLength={1} className='arrow-line' stroke='#ff5a1f' strokeWidth={4.5} />
                <path d={head} pathLength={1} className='arrow-head' stroke='#ff5a1f' strokeWidth={4.5} />
            </g>
        </svg>
    );
}
