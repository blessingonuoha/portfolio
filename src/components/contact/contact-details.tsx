import { CalendarDays, Download, Mail, MapPin, Share2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { SITE, SOCIALS } from '@/lib/content';
import { CopyEmail } from './copy-email';
import { CalendlyLink } from './calendly-link';

const linkCls = 'text-[20px] leading-[150%] font-bold tracking-[-0.4px] text-ink underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink max-[480px]:text-[16px]';

function Card({ icon, title, children, wide }: { icon: ReactNode; title: string; children: ReactNode; wide?: boolean }) {
    return (
        <div className={`${wide ? 'col-span-2 max-[480px]:col-span-1 ' : ''}rounded-[20px] bg-white p-8 max-[992px]:rounded-xl max-[992px]:p-5 max-[480px]:rounded-[10px] max-[480px]:p-[14px]`}>
            <div className='mb-5 border-b border-gray pb-5'>
                <div className='flex size-[52px] items-center justify-center rounded-2xl bg-soft max-[992px]:size-14 max-[992px]:rounded-[10px] max-[480px]:size-12'>
                    {icon}
                </div>
            </div>
            <h3 className='mb-2 text-[24px] leading-[150%] font-bold tracking-[-0.48px] text-ink max-[992px]:mb-[5px] max-[480px]:text-[20px]'>
                {title}
            </h3>
            {children}
        </div>
    );
}

export function ContactDetails() {
    const socials = SOCIALS.filter((s) => s.label !== 'Email');
    return (
        <aside aria-label='Contact details' className='grid w-full max-w-[585px] grid-cols-2 gap-[30px] max-[992px]:max-w-full max-[992px]:gap-4 max-[480px]:grid-cols-1 max-[480px]:gap-[10px]'>
            <Card icon={<Mail className='size-6' aria-hidden />} title='Email' wide>
                <a href={`mailto:${SITE.email}`} className={`${linkCls} break-all`}>
                    {SITE.email}
                </a>
                <div className='mt-3'>
                    <CopyEmail email={SITE.email} />
                </div>
            </Card>
            <Card icon={<MapPin className='size-6' aria-hidden />} title='Location'>
                <p className={linkCls.replace(' hover:underline', '')}>{SITE.location}</p>
            </Card>
            <Card icon={<CalendarDays className='size-6' aria-hidden />} title='Book a call'>
                <CalendlyLink url={SITE.calendly} className={linkCls}>
                    Schedule a one-on-one
                </CalendlyLink>
            </Card>
            <Card icon={<Download className='size-6' aria-hidden />} title='Resume'>
                <a href={SITE.resume} download className={linkCls}>
                    Download PDF
                </a>
            </Card>
            <Card icon={<Share2 className='size-6' aria-hidden />} title='Socials'>
                <ul className='flex flex-wrap gap-3' aria-label='Social profiles'>
                    {socials.map((s) => (
                        <li key={s.label}>
                            <a
                                href={s.href}
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label={s.label}
                                className='flex size-10 items-center justify-center rounded-[10px] bg-soft text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink'
                            >
                                <s.icon className='size-5' aria-hidden />
                            </a>
                        </li>
                    ))}
                </ul>
            </Card>
        </aside>
    );
}
