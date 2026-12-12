'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/** Headline word that rolls through a list inside an orange pill. All words share one grid cell, so the pill is as wide as the longest. */
export function HeroWord({ words, interval = 2400 }: { words: string[]; interval?: number }) {
    const [idx, setIdx] = useState(0);
    const [prev, setPrev] = useState<number | null>(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const id = window.setInterval(() => {
            setIdx((i) => {
                setPrev(i);
                return (i + 1) % words.length;
            });
        }, interval);
        return () => window.clearInterval(id);
    }, [words.length, interval]);

    return (
        <span className='relative inline-grid overflow-hidden rounded-[10px] bg-coral px-[0.28em] align-baseline text-white'>
            {words.map((w, i) => (
                <span
                    key={w}
                    className={cn(
                        'hero-word col-start-1 row-start-1 text-center',
                        i === idx && 'is-active',
                        i === prev && i !== idx && 'is-leaving',
                    )}
                >
                    {w}
                </span>
            ))}
        </span>
    );
}
