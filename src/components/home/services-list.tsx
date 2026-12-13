import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/lib/content';
import { StaggerIn } from '@/components/site/stagger-in';

/**
 * Template services list (a-4): ink rows with a dashed-feel divider. On hover
 * the number brightens, the name goes white and the arrow pill fills coral.
 */
export function ServicesList() {
    return (
        <StaggerIn className='border-t border-[#f6f6f633]'>
            {SERVICES.map((service, i) => (
                <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className='group relative block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-coral border-b border-[#f6f6f633] py-8 pl-6 max-lg:py-6 max-lg:pl-[10px]'
                >
                    <div className='flex items-start justify-between gap-6 max-md:gap-3'>
                        <div className='flex items-start gap-10 max-md:gap-4'>
                            <span className='w-6 flex-none pt-3 text-[20px] tabular-nums leading-[150%] font-bold text-[#f6f6f999] transition-colors duration-500 group-hover:text-white/60 max-md:text-[16px]'>
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <div>
                                <h3 className='text-[48px] leading-[150%] font-bold tracking-[-0.96px] text-soft transition-colors duration-500 group-hover:text-white max-lg:text-[36px] max-md:text-[28px] max-[480px]:text-[22px] max-[480px]:tracking-normal'>
                                    {service.name}
                                </h3>
                                <p className='max-w-[700px] text-[18px] leading-[150%] text-[#f6f6f999] max-md:text-[15px] max-md:leading-[140%]'>
                                    {service.short}
                                </p>
                            </div>
                        </div>
                        <span
                            aria-hidden
                            className='mt-3 flex h-12 w-full max-w-[60px] shrink-0 items-center justify-center rounded-[100px] border border-gray bg-transparent transition-colors duration-500 group-hover:border-coral group-hover:bg-coral max-lg:h-10 max-lg:max-w-[48px] max-md:h-8 max-md:max-w-[48px] max-[480px]:h-[30px] max-[480px]:max-w-[42px]'
                        >
                            <ArrowUpRight className='size-[18px] text-white/60 transition-all duration-500 group-hover:text-ink max-lg:size-4 max-[480px]:size-[14px]' />
                        </span>
                    </div>
                </Link>
            ))}
        </StaggerIn>
    );
}
