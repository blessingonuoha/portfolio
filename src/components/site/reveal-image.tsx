'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Template a-31 "Image Reveal": two page-coloured (cream) halves cover the image, then slide
 * off in opposite directions (outQuart, 1s, after 500ms) as the image settles
 * from 1.1× to 1×. Runs once when ~15% of the block is in view.
 */
export function RevealImage({
    src,
    alt,
    width,
    height,
    className,
    priority,
    sizes,
}: {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
    priority?: boolean;
    sizes?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);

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
            { threshold: 0.15 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div ref={ref} className={cn('reveal relative overflow-hidden', className)}>
            <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                priority={priority}
                sizes={sizes}
                quality={90}
                className='reveal-img h-auto w-full'
            />
            <span aria-hidden className='reveal-half-l' />
            <span aria-hidden className='reveal-half-r' />
        </div>
    );
}
