'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { isCalendlyUrl, loadCalendly, openCalendlyPopup } from '@/lib/calendly';

type Variant = 'dark' | 'coral' | 'white' | 'outline';

const INNER: Record<Variant, string> = {
    dark: 'bg-ink text-white',
    coral: 'bg-coral text-ink',
    white: 'bg-white text-ink',
    outline: 'border border-ink bg-transparent text-ink',
};

type Props = {
    href: string;
    children: string;
    variant?: Variant;
    arrow?: boolean;
    className?: string;
    external?: boolean;
};

/**
 * Template "primary-button": 5px radius, 18px text, and the label rolls up
 * out of view while an identical one rolls in from below on hover.
 */
export function SiteButton({ href, children, variant = 'dark', arrow = false, className, external }: Props) {
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
    const inner = (
        <span
            className={cn(
                'inline-flex items-center justify-center gap-2 rounded-[5px] px-[22px] py-[13px] text-[18px] leading-[140%] font-normal',
                INNER[variant],
            )}
        >
            <span className='relative flex overflow-hidden'>
                <span className='block transition-transform duration-300 ease-out group-hover/btn:-translate-y-full'>{children}</span>
                <span
                    aria-hidden
                    className='absolute inset-x-0 top-full block transition-transform duration-300 ease-out group-hover/btn:-translate-y-full'
                >
                    {children}
                </span>
            </span>
            {arrow && <ArrowUpRight className='size-[18px] shrink-0' aria-hidden />}
        </span>
    );
    const cls = cn('group/btn inline-block', className);
    return isExternal ? (
        <a
            href={href}
            className={cls}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel='noopener noreferrer'
            {...(isCalendlyUrl(href)
                ? {
                      onPointerEnter: () => void loadCalendly().catch(() => {}),
                      onClick: (e: React.MouseEvent) => openCalendlyPopup(e, href),
                  }
                : {})}
        >
            {inner}
        </a>
    ) : (
        <Link href={href} className={cls}>
            {inner}
        </Link>
    );
}
