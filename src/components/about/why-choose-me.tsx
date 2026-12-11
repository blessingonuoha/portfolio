import { RevealImage } from '@/components/site/reveal-image';
import { SiteButton } from '@/components/site/site-button';

const POINTS = [
    {
        title: 'Frontend craft',
        body: 'Fast, accessible interfaces in React, Next.js and TypeScript, built to be maintained.',
    },
    {
        title: 'Web3 fluency',
        body: 'Solidity and wallet-connected UIs, with security audits that cut contract vulnerabilities by 98%.',
    },
    {
        title: 'Product thinking',
        body: 'Onboarding and retention work that helped drive 75% user growth on Jamit.',
    },
    {
        title: 'Clear communication',
        body: 'Small reviewable increments and preview deploys, so you always see real progress.',
    },
];

/** Template "why-chooses-us": typography column + RevealImage, title first on tablet. */
export function WhyChooseMe() {
    return (
        <section className='section pt-0'>
            <div className='container-r'>
                <div className='flex justify-between gap-[30px] max-[992px]:flex-col'>
                    <div className='w-full max-w-[600px] max-[992px]:max-w-full'>
                        <RevealImage
                            src='/gallery/my-linkedin-profile.jpeg'
                            alt='Portrait of Blessing Onuoha'
                            width={1024}
                            height={1280}
                            sizes='(max-width: 991px) 100vw, 600px'
                            className='rounded-[20px] max-[768px]:rounded-[12px]'
                        />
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
                            I’m a Frontend &amp; Web3 Engineer with 3+ years of experience shipping 25+ products.
                            I pair strong fundamentals with a taste for polish, and I stay close to the outcome:
                            faster pages, safer contracts, happier users.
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
