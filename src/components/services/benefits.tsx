import { ElasticEdge } from '@/components/site/elastic-edge';
import { SectionHeader } from '@/components/site/section-header';
import { StaggerList } from '@/components/site/stagger-list';
import { SiteButton } from '@/components/site/site-button';

const BENEFITS = [
    {
        title: 'One person, start to finish',
        body: 'You talk directly to the engineer building your product, so there are no hand-offs and nothing gets lost in translation.',
    },
    {
        title: 'Accessible and fast by default',
        body: 'Semantic markup, keyboard support, optimised images and fonts, and reduced-motion fallbacks are part of the build, not extras.',
    },
    {
        title: 'Frontend and on-chain in one place',
        body: 'I work across the app layer, the backend and smart contracts, which keeps web3 products consistent and easier to secure.',
    },
    {
        title: 'Clear, regular communication',
        body: 'Small increments, preview deploys and written updates mean you always know where the project stands.',
    },
];

/** Template benefit block: dark panel, title left, ruled benefit list right. */
export function Benefits() {
    return (
        <section className='section benefit-section relative bg-[#222] py-[110px] max-[992px]:py-[100px] max-[768px]:py-20 max-[480px]:py-[60px]'>
            <ElasticEdge color='#222222' behindColor='#fbf1ea' />
            <div className='container-r'>
                <div className='flex items-center justify-between gap-[75px] max-[992px]:flex-col max-[992px]:gap-10'>
                    <div className='w-full max-w-[555px] max-[992px]:max-w-full max-[992px]:text-center'>
                        <SectionHeader
                            white
                            className='!mb-0 max-[992px]:justify-center [&>div]:max-w-full'
                            subtitle='Benefits'
                            title='Why work with me'
                            description='Practical reasons teams bring me in, whether for a single feature or a whole product.'
                        />
                        <div className='mt-12 max-[992px]:flex max-[992px]:justify-center'>
                            <SiteButton href='/contact' variant='coral' arrow>
                                Start a project
                            </SiteButton>
                        </div>
                    </div>
                    <StaggerList className='flex w-full max-w-[506px] flex-col gap-6 max-[992px]:max-w-full'>
                        {BENEFITS.map((b, i) => (
                            <li
                                key={b.title}
                                className='stagger-item flex items-start gap-5 border-t border-white/20 pt-6 max-[992px]:gap-4 max-[992px]:pt-5 max-[480px]:flex-col max-[480px]:gap-[10px]'
                            >
                                <span aria-hidden className='text-[24px] leading-[150%] font-bold text-coral'>
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <div className='max-w-[455px] max-[992px]:max-w-[600px]'>
                                    <h3 className='mb-2 text-[24px] leading-[150%] font-bold tracking-[-0.48px] text-white'>
                                        {b.title}
                                    </h3>
                                    <p className='max-w-[360px] text-white/70'>
                                        {b.body}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </StaggerList>
                </div>
            </div>
        </section>
    );
}
