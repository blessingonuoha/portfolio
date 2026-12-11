import { Ticker } from '@/components/site/ticker';
import { PROJECTS } from '@/lib/content';

/** "Trusted partners" slot: 60s logo ticker; real project names as wordmarks. */
export function PartnersTicker() {
    return (
        <Ticker duration={60}>
            {PROJECTS.map((p) => (
                <div key={p.title} className='flex items-center'>
                    <span className='mr-12 text-[32px] leading-[120%] font-bold tracking-[-0.64px] whitespace-nowrap text-ink/70 max-lg:mr-[30px] max-md:mr-6 max-md:text-[26px] max-[480px]:mr-4 max-[480px]:text-[22px]'>
                        {p.title}
                    </span>
                    <span
                        aria-hidden
                        className='mr-12 size-[5px] rounded-full bg-gray max-lg:mr-[30px] max-md:mr-6 max-[480px]:mr-4'
                    />
                </div>
            ))}
        </Ticker>
    );
}
