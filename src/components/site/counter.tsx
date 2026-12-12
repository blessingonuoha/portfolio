'use client';

import { useEffect, useRef, useState } from 'react';

const DIGITS = Array.from({ length: 10 }, (_, i) => i);

/**
 * Odometer counter (template a-3 "History Counter Up"): each digit is a
 * column of 0–9 that rolls up over 2.5s on the template's custom bezier when
 * the block scrolls into view (15% offset). Non-digits render statically.
 */
export function Counter({ value, className }: { value: string; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const [active, setActive] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
            rootMargin: '0px 0px -15% 0px',
        });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <span ref={ref} className={className} aria-label={value} role='text'>
            <span aria-hidden className='inline-flex h-[1em] overflow-hidden leading-none tabular-nums'>
                {value.split('').map((ch, i) => {
                    if (!/\d/.test(ch)) {
                        return (
                            <span key={i} className='block h-[1em] leading-none'>
                                {ch}
                            </span>
                        );
                    }
                    const d = Number(ch);
                    return (
                        <span key={i} className='block h-[1em] overflow-hidden'>
                            <span className='odo-col' style={{ transform: `translateY(-${active ? d * 10 : 0}%)` }}>
                                {DIGITS.map((n) => (
                                    <span key={n} className='block h-[1em] leading-none'>
                                        {n}
                                    </span>
                                ))}
                            </span>
                        </span>
                    );
                })}
            </span>
        </span>
    );
}
