import { ArrowUpRight, CalendarDays, Download, Mail, MapPin, Share2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { SITE, SOCIALS } from '@/lib/content';
import { StaggerList } from '@/components/site/stagger-list';
import { CopyEmail } from './copy-email';
import { CalendlyLink } from './calendly-link';

// Value line: big and bold. `stretch` makes the link cover the whole card.
const valueCls = 'block text-[22px] leading-[140%] font-bold tracking-[-0.4px] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral max-[480px]:text-[18px]';
const stretchCls = 'after:absolute after:inset-0 after:rounded-[inherit] after:content-[""]';

function Card({
    icon,
    title,
    children,
    wide,
    interactive,
}: {
    icon: ReactNode;
    title: string;
    children: ReactNode;
    wide?: boolean;
    interactive?: boolean;
}) {
    return (
        <div
            className={`stagger-item group/card relative rounded-[18px] border border-white/10 bg-[#1c1c1c] p-6 transition-[transform,border-color,background-color] duration-300 max-[480px]:rounded-xl max-[480px]:p-4 ${
                wide ? 'col-span-2 max-[480px]:col-span-1 ' : ''
            }${interactive ? 'hover:-translate-y-1 hover:border-coral/60 hover:bg-[#222]' : ''}`}
        >
            <div className='mb-5 flex items-center gap-3'>
                <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl bg-coral/15 text-coral transition-colors duration-300 ${
                        interactive ? 'group-hover/card:bg-coral group-hover/card:text-ink' : ''
                    }`}
                >
                    {icon}
                </div>
                <h3 className='text-[14px] leading-[150%] font-medium tracking-[0.2px] text-white/60'>{title}</h3>
                {interactive && (
                    <ArrowUpRight
                        className='ml-auto size-5 text-white/40 transition-[transform,color] duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-coral'
                        aria-hidden
                    />
                )}
            </div>
            {children}
        </div>
    );
}

export function ContactDetails() {
    const socials = SOCIALS.filter((s) => s.label !== 'Email');
    return (
        <StaggerList as='aside' aria-label='Contact details' className='grid w-full max-w-[585px] grid-cols-2 gap-4 min-[993px]:grid-rows-[auto_1fr_1fr] max-[992px]:max-w-full max-[480px]:grid-cols-1 max-[480px]:gap-3'>
            <Card icon={<Mail className='size-5' aria-hidden />} title='Email' wide>
                <a href={`mailto:${SITE.email}`} className={`${valueCls} break-all hover:text-coral`}>
                    {SITE.email}
                </a>
                <div className='mt-4'>
                    <CopyEmail email={SITE.email} />
                </div>
            </Card>
            <Card icon={<MapPin className='size-5' aria-hidden />} title='Location'>
                <p className={valueCls}>{SITE.location}</p>
            </Card>
            <Card interactive icon={<CalendarDays className='size-5' aria-hidden />} title='Book a call'>
                <CalendlyLink url={SITE.calendly} className={`${valueCls} ${stretchCls}`}>
                    Schedule a one-on-one
                </CalendlyLink>
            </Card>
            <Card interactive icon={<Download className='size-5' aria-hidden />} title='Resume'>
                <a href={SITE.resume} download className={`${valueCls} ${stretchCls}`}>
                    Download PDF
                </a>
            </Card>
            <Card icon={<Share2 className='size-5' aria-hidden />} title='Socials'>
                <ul className='flex flex-wrap gap-3' aria-label='Social profiles'>
                    {socials.map((s) => (
                        <li key={s.label}>
                            <a
                                href={s.href}
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label={s.label}
                                className='flex size-10 items-center justify-center rounded-[10px] border border-white/15 text-white transition-colors hover:border-coral hover:bg-coral hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral'
                            >
                                <s.icon className='size-5' aria-hidden />
                            </a>
                        </li>
                    ))}
                </ul>
            </Card>
        </StaggerList>
    );
}
