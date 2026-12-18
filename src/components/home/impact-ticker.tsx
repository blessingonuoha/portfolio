import { StaggerList } from '@/components/site/stagger-list';
import { Ticker } from '@/components/site/ticker';
import { IMPACT } from '@/lib/content';

/** Template testimonial ticker slot (40s): 520px soft cards with real outcomes. */
export function ImpactTicker({ dark }: { dark?: boolean }) {
    return (
        <StaggerList as='div'>
            <Ticker duration={40} reverse innerClassName='items-stretch'>
                {IMPACT.map((item) => (
                    <article
                        key={item.metric}
                        className={`stagger-item mr-8 flex w-[520px] flex-col justify-between rounded-[20px] p-8 max-lg:mr-5 max-lg:w-[470px] max-lg:p-5 max-md:mr-4 max-md:w-[420px] max-md:rounded-2xl max-md:p-4 max-[480px]:w-[316px] ${
                            dark ? 'border border-white/10 bg-[#1c1c1c]' : 'bg-soft'
                        }`}
                    >
                        <div className='mb-[50px] max-lg:mb-[30px] max-[480px]:mb-5'>
                            <p className={`mb-1 text-[40px] leading-[110%] font-bold tracking-[-0.8px] max-md:text-[32px] ${dark ? 'text-white' : ''}`}>{item.metric}</p>
                            <p className='mb-[14px] text-[16px] font-medium text-coral'>{item.label}</p>
                            <p className={`text-[16px] whitespace-normal max-[480px]:text-[14px] ${dark ? 'text-white/70' : 'text-ink'}`}>{item.body}</p>
                        </div>
                        <div className={`border-t border-dashed pt-4 max-md:pt-[10px] ${dark ? 'border-white/20 text-white' : 'border-[#17171733]'}`}>
                            <p className='text-[18px] leading-[130%] font-bold'>{item.project}</p>
                            <p className={`text-[14px] ${dark ? 'text-white/60' : 'text-gray'}`}>Project outcome</p>
                        </div>
                    </article>
                ))}
            </Ticker>
        </StaggerList>
    );
}
