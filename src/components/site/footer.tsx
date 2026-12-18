import Link from 'next/link';
import { FOOTER_LINKS, SITE, SOCIALS } from '@/lib/content';
import { FooterPixels } from './footer-pixels';
import { CalendlyLink } from '@/components/contact/calendly-link';
import { isCalendlyUrl } from '@/lib/calendly';

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
    return (
        <div>
            <h5 className='mb-7 text-[24px] text-soft max-lg:mb-5 max-sm:text-[20px]'>{title}</h5>
            <ul className='flex flex-col gap-3'>
                {links.map((l) => (
                    <li key={l.label}>
                        {isCalendlyUrl(l.href) ? (
                            <CalendlyLink url={l.href} className='text-[18px] text-white/70 transition-colors hover:text-white'>
                                {l.label}
                            </CalendlyLink>
                        ) : (
                            <Link
                                href={l.href}
                                className='text-[18px] text-white/70 transition-colors hover:text-white'
                                {...(/^https?:/.test(l.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            >
                                {l.label}
                            </Link>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

/** Footer: dark block (pitch, site map / support / contact) that sticks to the bottom so the page lifts off it. */
export function Footer() {
    return (
        <footer className='section footer sticky bottom-0 z-0 overflow-hidden bg-ink !pt-0 !pb-12 max-sm:!pb-8'>
            <FooterPixels />
            <div className='container-r relative'>
                <div className='border-b border-white/10 py-[70px] max-md:py-10'>
                    <h4 className='max-w-[640px] text-[33px] leading-[130%] tracking-[-0.5px] text-white max-sm:text-[24px]'>
                        Let’s build something fast, accessible and a little bit special.
                    </h4>
                    <a href={`mailto:${SITE.email}`} className='mt-6 inline-block border-b border-coral text-[24px] text-coral max-sm:text-[18px]'>
                        {SITE.email}
                    </a>
                </div>
                <div className='grid grid-cols-[1.4fr_1fr_1fr_1.4fr] gap-10 py-[70px] max-lg:grid-cols-2 max-md:py-10 max-sm:grid-cols-1'>
                    <div>
                        <Link href='/' className='text-[28px] font-bold text-white'>
                            {SITE.name}
                        </Link>
                        <p className='mt-4 max-w-[300px] text-[18px] text-white/70'>
                            {SITE.role}. {SITE.tagline}
                        </p>
                    </div>
                    <Col title='Site Map' links={FOOTER_LINKS.sitemap} />
                    <Col title='Support' links={FOOTER_LINKS.support} />
                    <div>
                        <h5 className='mb-7 text-[24px] text-soft max-lg:mb-5 max-sm:text-[20px]'>Contact</h5>
                        <ul className='flex flex-col gap-3 text-[18px] text-white/70'>
                            <li>{SITE.location}</li>
                            <li>
                                <a href={`mailto:${SITE.email}`} className='transition-colors hover:text-white'>
                                    {SITE.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className='flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8'>
                    <p className='text-[16px] text-white/70'>
                        © {new Date().getFullYear()} {SITE.name}.
                    </p>
                    <div className='flex items-center gap-3'>
                        {SOCIALS.map(({ label, href, icon: Icon }) => (
                            <a
                                key={label}
                                href={href}
                                aria-label={label}
                                target={href.startsWith('http') ? '_blank' : undefined}
                                rel='noopener noreferrer'
                                className='flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-coral hover:bg-coral hover:text-ink'
                            >
                                <Icon className='size-[18px]' />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
