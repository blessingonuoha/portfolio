'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE } from '@/lib/content';
import { SiteButton } from './site-button';
import { cn } from '@/lib/utils';

/**
 * Template navbar: fixed, transparent over the page, dashed rules on the
 * bottom edge and either side of the centred link group. Becomes a dark
 * dropdown panel under 991px.
 */
export function Navbar() {
    const pathname = usePathname();
    // Menu is open only for the route it was opened on, so navigating closes it
    // without resetting state inside an effect.
    const [openPath, setOpenPath] = useState<string | null>(null);
    const open = openPath === pathname;
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-50 border-b border-dashed border-line transition-colors duration-300',
                scrolled || open ? 'bg-white/90 backdrop-blur' : 'bg-transparent',
            )}
        >
            <a
                href='#main'
                className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-white'
            >
                Skip to content
            </a>
            <div className='container-r'>
                <div className='relative flex items-center justify-between gap-6 max-lg:py-3'>
                    <Link href='/' className='z-10 text-[24px] leading-none font-bold tracking-[-0.5px]' aria-label={`${SITE.name} — home`}>
                        {SITE.name.split(' ')[0]}
                        <span className='text-coral'>.</span>
                    </Link>

                    <nav
                        aria-label='Primary'
                        className={cn(
                            'flex w-full max-w-[854px] items-center justify-center gap-[25px] border-x border-dashed border-line py-7',
                            'max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:max-h-[90vh] max-lg:w-auto max-lg:max-w-none max-lg:flex-col max-lg:items-start max-lg:gap-0 max-lg:overflow-auto max-lg:border-0 max-lg:bg-ink max-lg:p-5',
                            !open && 'max-lg:hidden',
                        )}
                    >
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isCurrent(item.href) ? 'page' : undefined}
                                className={cn(
                                    'border-b border-transparent text-[18px] transition-all duration-[350ms] hover:border-ink',
                                    isCurrent(item.href) && 'border-ink',
                                    'max-lg:mb-2.5 max-lg:border-b-0 max-lg:text-white max-lg:hover:text-coral',
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className='z-10 flex items-center gap-3'>
                        <SiteButton href='/contact' className='max-lg:hidden'>
                            Let’s talk
                        </SiteButton>
                        <button
                            type='button'
                            onClick={() => setOpenPath(open ? null : pathname)}
                            aria-expanded={open}
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            className='hidden size-11 items-center justify-center rounded-[5px] border border-ink/20 max-lg:flex'
                        >
                            {open ? <X className='size-5' /> : <Menu className='size-5' />}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
