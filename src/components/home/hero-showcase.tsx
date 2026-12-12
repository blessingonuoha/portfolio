'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Pinwheel } from '@/components/site/pinwheel';
import { cn } from '@/lib/utils';

export type HeroSlide = { title: string; category: string; href: string; src: string };

const INTERVAL = 3800;
const PILLS = [
    { label: 'React', cls: 'left-[4%] top-[20%]', delay: '0s' },
    { label: 'Next.js', cls: 'left-[9%] top-[46%]', delay: '-1.6s' },
    { label: 'TypeScript', cls: 'left-[3%] top-[70%]', delay: '-3.1s' },
];

/**
 * Interactive hero visual: the notched frame cycles through real project screenshots, tilts toward the pointer in 3D,
 * and carries floating glass chips at different depths. The two notches hold the "open to remote" tag and the current project.
 */
export function HeroShowcase({ slides }: { slides: HeroSlide[] }) {
    const [idx, setIdx] = useState(0);
    const stage = useRef<HTMLDivElement>(null);
    const raf = useRef(0);

    useEffect(() => {
        if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const id = window.setInterval(() => setIdx((i) => (i + 1) % slides.length), INTERVAL);
        return () => window.clearInterval(id);
    }, [slides.length]);

    const move = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse') return;
        const el = stage.current;
        if (!el) return;
        const { clientX, clientY } = e;
        cancelAnimationFrame(raf.current);
        raf.current = requestAnimationFrame(() => {
            const r = el.getBoundingClientRect();
            const x = (clientX - r.left) / r.width;
            const y = (clientY - r.top) / r.height;
            el.style.setProperty('--ry', `${((x - 0.5) * 12).toFixed(2)}deg`);
            el.style.setProperty('--rx', `${((0.5 - y) * 10).toFixed(2)}deg`);
            el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
            el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        });
    };
    const leave = () => {
        const el = stage.current;
        if (!el) return;
        cancelAnimationFrame(raf.current);
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
    };

    const current = slides[idx];
    return (
        <div
            ref={stage}
            onPointerMove={move}
            onPointerLeave={leave}
            className='hero-stage hero-rise group/stage relative aspect-[631/560] w-full max-w-[631px] [container-type:inline-size] max-lg:max-w-full'
            style={{ '--d': '250ms' } as React.CSSProperties}
        >
            <div className='pointer-events-none absolute -top-[70px] -right-[60px] size-[240px] max-md:-top-8 max-md:-right-6 max-md:size-[130px]' aria-hidden>
                <Pinwheel className='pinwheel-spin size-full' />
            </div>

            <div className='hero-tilt absolute inset-0'>
                <div className='notch-hero absolute inset-0 bg-ink'>
                    {slides.map((s, i) => (
                        <Image
                            key={s.src}
                            src={s.src}
                            alt={i === idx ? `${s.title} — ${s.category}` : ''}
                            aria-hidden={i !== idx}
                            fill
                            priority={i === 0}
                            sizes='(max-width: 991px) 100vw, 631px'
                            className={cn(
                                'object-cover object-top transition-[opacity,transform] duration-[900ms] ease-out',
                                i === idx ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0',
                            )}
                        />
                    ))}
                    <span
                        aria-hidden
                        className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/stage:opacity-100'
                        style={{ background: 'radial-gradient(circle at var(--mx,70%) var(--my,30%), rgba(255,255,255,0.22), transparent 42%)' }}
                    />
                </div>

                {/* Top-right notch: availability */}
                <div className='absolute top-0 right-0 flex h-[calc(7.29cqw-6px)] max-w-[46%] items-center gap-[1.2cqw] rounded-full bg-white/90 px-[1.8cqw] text-[clamp(10px,2.1cqw,14px)] font-medium text-ink shadow-[0_6px_20px_-8px_rgba(0,0,0,0.25)] [transform:translateZ(40px)]'>
                    <span className='relative flex size-[1.5cqw] min-h-[6px] min-w-[6px]'>
                        <span className='absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/70' />
                        <span className='relative inline-flex size-full rounded-full bg-emerald-500' />
                    </span>
                    <span className='truncate'>Open to remote</span>
                </div>

                {/* Bottom-left notch: current project */}
                <Link
                    href={current.href}
                    className='absolute bottom-0 left-0 flex h-[calc(7.29cqw-6px)] max-w-[46%] items-center gap-[1.2cqw] overflow-hidden rounded-full bg-ink px-[1.8cqw] text-[clamp(10px,2.1cqw,14px)] font-medium text-white [transform:translateZ(40px)]'
                    aria-label={`View ${current.title} project`}
                >
                    <span className='truncate'>{current.title}</span>
                    <span className='hidden truncate text-white/60 min-[420px]:inline'>· {current.category.split('·')[0].trim()}</span>
                    <ArrowUpRight className='size-[1em] flex-none' aria-hidden />
                    <span
                        key={idx}
                        aria-hidden
                        className='hero-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-coral'
                        style={{ animationDuration: `${INTERVAL}ms` }}
                    />
                </Link>

                {/* Floating tech chips at different depths */}
                {PILLS.map((p, i) => (
                    <span
                        key={p.label}
                        aria-hidden
                        className={cn(
                            'hero-float absolute rounded-full border border-white/25 bg-ink/60 px-[1.8cqw] py-[0.8cqw] text-[clamp(10px,2cqw,13px)] font-medium text-white shadow-[0_8px_24px_-10px_rgba(0,0,0,0.5)] backdrop-blur-md',
                            p.cls,
                        )}
                        style={{ animationDelay: p.delay, transform: `translateZ(${60 + i * 12}px)` }}
                    >
                        {p.label}
                    </span>
                ))}
                <span
                    aria-hidden
                    className='hero-float absolute right-[5%] bottom-[16%] rounded-[14px] bg-white px-[2.2cqw] py-[1.4cqw] text-ink shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] [transform:translateZ(80px)]'
                    style={{ animationDelay: '-2.2s' }}
                >
                    <span className='block text-[clamp(16px,4.6cqw,30px)] leading-none font-bold'>4+</span>
                    <span className='block text-[clamp(9px,1.9cqw,12px)] text-gray'>years building</span>
                </span>
            </div>
        </div>
    );
}
