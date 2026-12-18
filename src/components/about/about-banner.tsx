import { Briefcase, Rocket, ShieldCheck, TrendingUp, type LucideIcon } from 'lucide-react';
import { PhotoArrow } from '@/components/about/photo-arrow';
import { Counter } from '@/components/site/counter';
import Image from 'next/image';
import { RevealFrame } from '@/components/site/reveal-frame';
import { SiteButton } from '@/components/site/site-button';
import { STATS } from '@/lib/content';

const STAT_ICONS: LucideIcon[] = [Briefcase, Rocket, TrendingUp, ShieldCheck];

/** Template "about-us-banner": display title, bold lead, buttons, wide reveal image, 4 counter cards. */
export function AboutBanner() {
    return (
        <section className='section pt-[calc(var(--nav-h)+60px)] max-[992px]:pt-[calc(var(--nav-h)+40px)]'>
            <div className='container-r'>
                <div className='mb-[45px] text-center max-[992px]:mb-10'>
                    <div className='mb-9 max-[992px]:mb-[30px] max-[768px]:mb-6'>
                        <h1 className='text-[120px] leading-[150%] font-bold tracking-[-2.4px] text-ink max-[992px]:text-[90px] max-[992px]:leading-[120%] max-[768px]:mb-[10px] max-[768px]:text-[62px] max-[768px]:tracking-[-1px] max-[480px]:text-[48px]'>
                            About Me
                        </h1>
                        <p className='mx-auto max-w-[1100px] text-[28px] leading-[150%] font-bold tracking-[-0.56px] text-gray max-[992px]:text-[22px] max-[768px]:text-[18px] max-[768px]:leading-[140%] max-[768px]:font-medium max-[768px]:tracking-[-0.2px] max-[480px]:text-[16px]'>
                            I am Blessing, a product engineer who ships fast, accessible products. I
                            work from concept to production with React, Next.js and TypeScript, and I care as
                            much about the details users feel as the architecture they never see.
                        </p>
                    </div>
                    <div className='flex flex-wrap items-center justify-center gap-6 max-[768px]:gap-[10px]'>
                        <SiteButton href='/services' variant='dark'>
                            My Services
                        </SiteButton>
                        <SiteButton href='/contact' variant='outline'>
                            Get in touch
                        </SiteButton>
                    </div>
                </div>

                <RevealFrame className='group/blob hero-sheets relative isolate mb-[110px] max-[992px]:mb-10 max-[768px]:mb-6 max-[480px]:mb-[10px]'>
                    {/* Hover backdrop: two masked colour sheets (outer + inner) that pop in behind the photo — see .hero-sheet in globals.css */}
                    <span aria-hidden className='hero-sheet hero-sheet-1' />
                    <span aria-hidden className='hero-sheet hero-sheet-2' />
                    <Image
                        src='/gallery/work-2.jpg'
                        alt='Blessing with teammates at a Jamit event'
                        width={1920}
                        height={1080}
                        priority
                        quality={90}
                        sizes='(max-width: 1350px) 100vw, 1320px'
                        className='h-auto w-full rounded-[2.5rem] max-[992px]:rounded-[2rem] max-[768px]:rounded-[1.25rem]'
                    />
                    <PhotoArrow />
                </RevealFrame>

                <ul className='grid list-none grid-cols-4 gap-[30px] max-[992px]:grid-cols-2 max-[992px]:gap-4 max-[480px]:gap-[10px]'>
                    {STATS.map((s, i) => {
                        const Icon = STAT_ICONS[i % STAT_ICONS.length];
                        return (
                            <li
                                key={s.label}
                                className='flex items-start gap-5 rounded-[14px] bg-soft p-5 max-[768px]:flex-col max-[768px]:gap-4 max-[768px]:rounded-[10px] max-[768px]:p-4 max-[480px]:p-[10px]'
                            >
                                <Icon className='size-10 shrink-0 text-coral max-[480px]:size-[30px]' strokeWidth={1.5} aria-hidden />
                                <div className='w-full max-w-[192px] max-[768px]:max-w-full'>
                                    <div className='mb-[10px] border-b border-dashed border-ink/10 pb-[15px] max-[768px]:pb-[10px]'>
                                        <Counter
                                            value={s.value}
                                            className='block text-[40px] leading-none font-bold tracking-[-0.8px] text-ink max-[768px]:text-[36px] max-[480px]:text-[28px]'
                                        />
                                    </div>
                                    <p className='text-[18px] leading-[150%] font-medium text-gray max-[480px]:text-[14px] max-[480px]:leading-[140%]'>
                                        {s.label}
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
