import { Check } from 'lucide-react';
import { SiteButton } from '@/components/site/site-button';
import type { Service } from '@/lib/content';

/** Template services-details: overview, two-column included list, short-details block. */
export function ServiceDetail({ service }: { service: Service }) {
    return (
        <section className='section services-details pb-0 pt-0'>
            <div className='container-r'>
                <div className='mx-auto w-full max-w-[1070px]'>
                    <div className='mb-[70px] max-[992px]:mb-10 max-[480px]:mb-4'>
                        <h2 className='mb-4 text-[40px] leading-[150%] font-bold tracking-[-0.8px] max-[992px]:text-[36px] max-[992px]:leading-[140%] max-[768px]:mb-[10px] max-[768px]:text-[30px] max-[480px]:text-[24px] max-[480px]:tracking-[-0.1px]'>
                            Service Overview
                        </h2>
                        <p className='text-[18px] leading-[150%] font-medium text-gray'>{service.overview}</p>
                    </div>
                    <div className='mb-[70px] max-[992px]:mb-10 max-[480px]:mb-4'>
                        <h2 className='mb-4 text-[40px] leading-[150%] font-bold tracking-[-0.8px] max-[992px]:text-[36px] max-[992px]:leading-[140%] max-[768px]:mb-[10px] max-[768px]:text-[30px] max-[480px]:text-[24px] max-[480px]:tracking-[-0.1px]'>
                            What’s Included
                        </h2>
                        <ul className='grid grid-cols-2 gap-x-10 gap-y-8 max-[768px]:grid-cols-1 max-[768px]:gap-y-5'>
                            {service.included.map((item) => (
                                <li key={item.title} className='relative pl-[30px] max-[768px]:pl-[25px]'>
                                    <Check
                                        aria-hidden
                                        className='absolute top-[6px] left-0 size-[18px] text-coral max-[480px]:top-[4px]'
                                        strokeWidth={3}
                                    />
                                    <h3 className='mb-1 text-[24px] leading-[150%] font-bold tracking-[-0.48px] max-[768px]:text-[20px]'>{item.title}</h3>
                                    <p className='text-gray'>{item.body}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className='mb-[110px] max-[768px]:mb-[60px]'>
                        <div className='mb-4 border-b border-gray pb-4'>
                            <h2 className='mb-4 text-[40px] leading-[150%] font-bold tracking-[-0.8px] max-[768px]:mb-[10px] max-[768px]:text-[32px] max-[480px]:text-[24px]'>
                                Your idea, built properly.
                            </h2>
                            <p className='max-w-[1065px] text-[18px] leading-[150%] font-medium text-gray'>
                                Tell me what you are trying to build and I will come back with an honest view on scope,
                                approach and timing.
                            </p>
                        </div>
                        <SiteButton href='/contact' variant='dark' arrow>
                            Connect With Me
                        </SiteButton>
                    </div>
                </div>
            </div>
        </section>
    );
}
