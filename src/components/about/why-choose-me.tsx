import Image from 'next/image';
import { RevealFrame } from '@/components/site/reveal-frame';
import { SiteButton } from '@/components/site/site-button';

const POINTS = [
    {
        title: 'Frontend craft',
        body: 'Fast, accessible interfaces in React, Next.js and TypeScript, built to be maintained.',
    },
    {
        title: 'Web3 fluency',
        body: 'Solidity and wallet-connected UIs, with security work that cut smart-contract vulnerabilities by 98%.',
    },
    {
        title: 'Product thinking',
        body: 'Production products that increased user acquisition by 75% and revenue by 65%.',
    },
    {
        title: 'Clear communication',
        body: 'Small reviewable increments and preview deploys, so you always see real progress.',
    },
];

/** Template "why-chooses-us": typography column + RevealFrame photo, title first on tablet. */
export function WhyChooseMe() {
    return (
        <section className='section pt-0'>
            <div className='container-r'>
                <div className='flex justify-between gap-[30px] max-[992px]:flex-col'>
                    <div className='w-full max-w-[600px] max-[992px]:max-w-full'>
                        <RevealFrame>
                            <Image
                                src='/gallery/my-linkedin-profile.jpg'
                                alt='Portrait of Blessing Onuoha'
                                width={1024}
                                height={1280}
                                quality={90}
                                sizes='(max-width: 991px) 100vw, 600px'
                                className='h-auto w-full rounded-[20px] max-[768px]:rounded-[12px]'
                            />
                        </RevealFrame>
                    </div>
                    <div className='w-full max-w-[630px] max-[992px]:order-first max-[992px]:max-w-full'>
                        <div className='mb-[60px] max-[992px]:mb-[50px] max-[992px]:text-center max-[768px]:mb-10'>
                            <div className='mb-3 inline-flex items-center gap-2 border border-ink/10 px-[11px] py-[6px]'>
                                <span aria-hidden className='size-[6px] rounded-full bg-coral' />
                                <span className='section-subtitle'>Why work with me</span>
                            </div>
                            <h2 className='section-title block'>Engineering with care for the people using it</h2>
                        </div>
                        <p className='section-description mb-12 max-w-[610px] max-[992px]:max-w-full max-[768px]:mb-[30px]'>
                            I am a Product Engineer with 4+ years building high-scale fintech, proptech, SaaS and Web3 applications. I pair strong fundamentals with a
                            taste for polish, and I stay close to the outcome: faster pages, safer contracts, happier users.
                        </p>
                        <div className='mb-12 grid grid-cols-2 gap-8 max-[992px]:gap-x-[60px] max-[992px]:gap-y-5 max-[768px]:mb-[30px] max-[480px]:grid-cols-1 max-[480px]:gap-4'>
                            {POINTS.map((p) => (
                                <div key={p.title} className='border-t border-gray/30 pt-3'>
                                    <h3 className='mb-[6px] text-[20px] leading-[150%] font-bold tracking-[-0.4px]'>{p.title}</h3>
                                    <p className='text-[18px] leading-[150%] font-medium text-gray max-[480px]:max-w-[300px]'>{p.body}</p>
                                </div>
                            ))}
                        </div>
                        <SiteButton href='/projects' variant='dark' arrow>
                            See my work
                        </SiteButton>
                    </div>
                </div>
            </div>
        </section>
    );
}
