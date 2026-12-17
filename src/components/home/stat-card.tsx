'use client';

import type { ReactNode } from 'react';
import { Counter } from '@/components/site/counter';

/**
 * Glass stat tile for dark backgrounds. A coral spotlight follows the pointer, the card lifts and its edge warms up on hover,
 * the icon bubble flips to coral, and a thin coral line draws across the bottom.
 */
export function StatCard({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
    const track = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse') return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };

    return (
        <div
            onPointerMove={track}
            className='group/stat relative flex items-start gap-5 overflow-hidden rounded-[18px] bg-white/[0.07] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_24px_44px_-28px_rgba(0,0,0,0.7)] ring-1 ring-white/15 backdrop-blur-xl transition-[transform,box-shadow,background-color] duration-500 ease-out ring-inset hover:-translate-y-1 hover:bg-white/[0.1] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_30px_50px_-26px_rgba(255,122,82,0.45)] hover:ring-coral/50 max-lg:gap-4 max-md:flex-col max-md:rounded-[14px] max-md:p-4 max-[480px]:p-[10px]'
        >
            {/* Corner sheen + pointer spotlight */}
            <span aria-hidden className='pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-transparent' />
            <span
                aria-hidden
                className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/stat:opacity-100'
                style={{ background: 'radial-gradient(220px circle at var(--mx, 50%) var(--my, 0%), rgba(255,122,82,0.28), transparent 70%)' }}
            />

            <span className='relative flex size-[50px] flex-none items-center justify-center rounded-full bg-gradient-to-b from-white/30 to-white/5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ring-1 ring-white/20 transition-all duration-500 ring-inset group-hover/stat:rotate-[-8deg] group-hover/stat:scale-110 group-hover/stat:bg-coral group-hover/stat:from-coral group-hover/stat:to-coral group-hover/stat:text-ink max-md:size-10'>
                {icon}
            </span>

            <div className='relative w-full max-w-[192px] max-md:max-w-full'>
                <div className='mb-[10px] border-b border-dashed border-white/20 pb-[15px] max-md:pb-[10px]'>
                    <Counter
                        value={value}
                        className='relative z-[1] text-[40px] leading-none font-bold tracking-[-0.8px] max-lg:text-[36px] max-lg:tracking-[-0.2px] max-[480px]:text-[28px]'
                    />
                </div>
                <p className='max-w-[160px] text-[16px] text-white/70 transition-colors duration-300 group-hover/stat:text-white max-[480px]:max-w-[140px] max-[480px]:text-[14px] max-[480px]:leading-[140%]'>
                    {label}
                </p>
            </div>

            <span
                aria-hidden
                className='absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-coral to-transparent transition-[width] duration-700 ease-out group-hover/stat:w-full'
            />
        </div>
    );
}
