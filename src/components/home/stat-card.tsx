'use client';

import type { ReactNode } from 'react';
import { Counter } from '@/components/site/counter';

/** Stat tile for dark backgrounds, same surface as the Contact cards: icon tile + muted label on top, big value below. */
export function StatCard({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
    return (
        <div className='group/stat relative rounded-[18px] border border-white/10 bg-[#1c1c1c] p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-coral/60 hover:bg-[#222] max-md:rounded-xl max-md:p-4'>
            <div className='mb-5 flex items-center gap-3 border-b border-white/15 pb-5 max-md:mb-4 max-md:pb-4'>
                <span className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-coral/15 text-coral transition-colors duration-300 group-hover/stat:bg-coral group-hover/stat:text-ink'>
                    {icon}
                </span>
                <p className='text-[14px] leading-[150%] font-medium tracking-[0.2px] text-white/60'>{label}</p>
            </div>
            <Counter
                value={value}
                className='block text-[40px] leading-none font-bold tracking-[-0.8px] text-white max-lg:text-[36px] max-[480px]:text-[28px]'
            />
        </div>
    );
}
