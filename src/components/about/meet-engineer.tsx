import Image from 'next/image';
import { SectionHeader } from '@/components/site/section-header';
import { SiteButton } from '@/components/site/site-button';
import { SITE, SOCIALS } from '@/lib/content';

/** Replaces the template's Team grid with one honest profile card. */
export function MeetEngineer() {
    return (
        <section className='section'>
            <div className='container-r'>
                <SectionHeader
                    className='justify-center text-center [&_p]:mx-auto'
                    subtitle='The person behind the work'
                    title='Meet the engineer'
                    description='One engineer, end to end: you work directly with me from the first call to the final deploy.'
                />
                <article className='zoom-on-hover mx-auto grid max-w-[900px] grid-cols-[320px_1fr] overflow-hidden rounded-[20px] bg-soft max-[768px]:grid-cols-1'>
                    <div className='relative overflow-hidden'>
                        <Image
                            src='/gallery/my-linkedin-profile.jpg'
                            alt={`${SITE.name}, ${SITE.role}`}
                            width={1024}
                            height={1280}
                            sizes='(max-width: 767px) 100vw, 320px'
                            className='zoom-img h-full w-full object-cover max-[768px]:aspect-[4/3] max-[768px]:object-top'
                        />
                    </div>
                    <div className='flex flex-col justify-center gap-4 p-10 max-[768px]:p-6'>
                        <div>
                            <h3 className='text-[32px] leading-[130%] font-bold tracking-[-0.64px]'>{SITE.name}</h3>
                            <p className='text-[18px] font-medium text-coral'>{SITE.role}</p>
                        </div>
                        <p className='text-[18px] leading-[150%] font-medium text-gray'>
                            Based in {SITE.location}. I build products with React, Next.js, TypeScript, Node.js and Solidity, and I’m available for freelance and
                            full-time remote work.
                        </p>
                        <ul className='flex flex-wrap gap-x-5 gap-y-1 text-[16px] font-medium'>
                            {SOCIALS.map((s) => (
                                <li key={s.label}>
                                    <a
                                        href={s.href}
                                        target={s.href.startsWith('http') ? '_blank' : undefined}
                                        rel='noopener noreferrer'
                                        className='underline decoration-ink/30 underline-offset-4 hover:decoration-coral'
                                    >
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className='flex flex-wrap gap-3'>
                            <SiteButton href={SITE.resume} variant='dark' external>
                                Download résumé
                            </SiteButton>
                            <SiteButton href='/contact' variant='outline'>
                                Contact me
                            </SiteButton>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
}
