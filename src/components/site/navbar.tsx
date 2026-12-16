'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE } from '@/lib/content';
import { cn } from '@/lib/utils';
import { CalendlyLink } from '@/components/contact/calendly-link';

const desktopCta =
    'group/cta flex items-center gap-2 rounded-full bg-coral py-2.5 pr-3 pl-5 text-[15px] leading-none font-medium text-ink transition-colors duration-300 hover:bg-white max-lg:hidden';
const mobileCta = 'mt-2 flex items-center justify-center gap-2 rounded-2xl bg-coral px-4 py-3.5 text-[16px] font-medium text-ink';
const ctaArrow = (
    <span className='flex size-6 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover/cta:rotate-45'>
        <ArrowUpRight className='size-3.5' aria-hidden />
    </span>
);

/**
 * Floating glass pill: sits detached from the top edge, dark translucent with a hairline border and a coral glow line.
 * A highlight slides between links on hover and rests on the current page. Slides away when scrolling down, returns on
 * scroll up. Under 1024px the links collapse into a floating panel under the pill.
 */
export function Navbar() {
    const pathname = usePathname();
    // Menu is open only for the route it was opened on, so navigating closes it without resetting state inside an effect.
    const [openPath, setOpenPath] = useState<string | null>(null);
    const open = openPath === pathname;
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);

    const navRef = useRef<HTMLElement>(null);
    const indicator = useRef<HTMLSpanElement>(null);
    const links = useRef<(HTMLAnchorElement | null)[]>([]);

    // On the contact page the header CTA books a call (Calendly popup) instead of linking back to the page we're on.
    const onContact = pathname.startsWith('/contact');

    const isCurrent = useCallback((href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href)), [pathname]);

    // Move the sliding highlight onto a link (or hide it). Writes straight to the DOM: no re-render per hover.
    const place = useCallback((el: HTMLElement | null) => {
        const ind = indicator.current;
        if (!ind) return;
        if (!el) {
            ind.style.opacity = '0';
            return;
        }
        ind.style.opacity = '1';
        ind.style.width = `${el.offsetWidth}px`;
        ind.style.transform = `translateX(${el.offsetLeft}px)`;
    }, []);

    const settle = useCallback(() => {
        const idx = NAV_ITEMS.findIndex((i) => isCurrent(i.href));
        place(idx >= 0 ? links.current[idx] : null);
    }, [isCurrent, place]);

    useEffect(() => {
        settle();
        window.addEventListener('resize', settle);
        return () => window.removeEventListener('resize', settle);
    }, [settle]);

    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 8);
            if (Math.abs(y - last) > 6) {
                setHidden(y > last && y > 240);
                last = y;
            }
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={cn(
                'pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] sm:px-4 sm:pt-4',
                hidden && !open && '-translate-y-[150%]',
            )}
            style={{ viewTransitionName: 'site-nav' }}
        >
            <a
                href='#main'
                className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-white'
            >
                Skip to content
            </a>

            <div className='pointer-events-auto relative w-full max-w-[880px]'>
                <div
                    className={cn(
                        'relative flex items-center justify-between gap-2 rounded-full border border-white/10 bg-ink/80 p-2 pl-5 text-white backdrop-blur-xl transition-[background-color,box-shadow] duration-300',
                        'shadow-[0_12px_40px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]',
                        scrolled && 'bg-ink/90 shadow-[0_18px_50px_-14px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)]',
                    )}
                >
                    {/* Coral glow line along the top edge */}
                    <span aria-hidden className='pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-coral/80 to-transparent' />

                    <Link href='/' className='text-[20px] leading-none font-bold tracking-[-0.4px]' aria-label={`${SITE.name} — home`}>
                        {SITE.name.split(' ')[0]}
                    </Link>

                    <nav
                        ref={navRef}
                        aria-label='Primary'
                        onMouseLeave={settle}
                        className='relative hidden items-center lg:flex'
                    >
                        <span
                            ref={indicator}
                            aria-hidden
                            className='pointer-events-none absolute top-0 left-0 h-full rounded-full border border-white/10 bg-white/10 opacity-0 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)]'
                        />
                        {NAV_ITEMS.map((item, i) => (
                            <Link
                                key={item.href}
                                ref={(el) => {
                                    links.current[i] = el;
                                }}
                                href={item.href}
                                aria-current={isCurrent(item.href) ? 'page' : undefined}
                                onMouseEnter={(e) => place(e.currentTarget)}
                                onFocus={(e) => place(e.currentTarget)}
                                onBlur={settle}
                                className={cn(
                                    'relative z-10 rounded-full px-4 py-2.5 text-[15px] leading-none text-white/65 transition-colors duration-200 hover:text-white',
                                    isCurrent(item.href) && 'text-white',
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className='flex items-center gap-2'>
                        {onContact ? (
                            <CalendlyLink url={SITE.calendly} className={desktopCta}>
                                Book a call
                                {ctaArrow}
                            </CalendlyLink>
                        ) : (
                            <Link href='/contact' className={desktopCta}>
                                Let’s talk
                                {ctaArrow}
                            </Link>
                        )}
                        <button
                            type='button'
                            onClick={() => setOpenPath(open ? null : pathname)}
                            aria-expanded={open}
                            aria-controls='mobile-nav'
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            className='hidden size-10 items-center justify-center rounded-full border border-white/10 bg-white/10 transition-colors hover:bg-white/20 max-lg:flex'
                        >
                            {open ? <X className='size-5' /> : <Menu className='size-5' />}
                        </button>
                    </div>
                </div>

                {/* Mobile / tablet panel */}
                <nav
                    id='mobile-nav'
                    aria-label='Mobile'
                    className={cn(
                        'absolute inset-x-0 top-full mt-2 origin-top rounded-[28px] border border-white/10 bg-ink/95 p-3 text-white shadow-[0_24px_60px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-[opacity,transform] duration-300 lg:hidden',
                        open ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0',
                    )}
                    inert={!open}
                >
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isCurrent(item.href) ? 'page' : undefined}
                            className={cn(
                                'flex items-center justify-between rounded-2xl px-4 py-3.5 text-[18px] text-white/70 transition-colors hover:bg-white/10 hover:text-white',
                                isCurrent(item.href) && 'bg-white/10 text-white',
                            )}
                        >
                            {item.label}
                            {isCurrent(item.href) && <span aria-hidden className='size-2 rounded-full bg-coral' />}
                        </Link>
                    ))}
                    {onContact ? (
                        <CalendlyLink url={SITE.calendly} className={mobileCta}>
                            Book a call
                            <ArrowUpRight className='size-4' aria-hidden />
                        </CalendlyLink>
                    ) : (
                        <Link href='/contact' className={mobileCta}>
                            Let’s talk
                            <ArrowUpRight className='size-4' aria-hidden />
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}
