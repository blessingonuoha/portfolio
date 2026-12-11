import { SectionHeader } from '@/components/site/section-header';
import { SiteButton } from '@/components/site/site-button';
import { SITE } from '@/lib/content';
import { CENTERED_HEADER } from './centered-header';
import { FaqAccordion } from './faq-accordion';

export function FaqSection() {
    return (
        <section className='section faq pb-0'>
            <div className='container-r'>
                <SectionHeader
                    className={CENTERED_HEADER}
                    subtitle='FAQ'
                    title='Questions, answered plainly'
                    description='How I work, what to expect, and how to get started.'
                />
                <div className='flex items-start justify-between gap-[10px] max-[992px]:flex-col max-[992px]:gap-[30px]'>
                    <div className='sticky top-[140px] flex w-full max-w-[410px] flex-col gap-[95px] rounded-[24px] bg-soft p-10 shadow-[inset_0_0_0_4px_rgba(0,0,0,0.02)] max-[992px]:static max-[992px]:order-1 max-[992px]:max-w-full max-[992px]:gap-[30px] max-[992px]:rounded-xl max-[992px]:p-6 max-[480px]:rounded-[10px] max-[480px]:p-3'>
                        <div>
                            <div className='mb-4 border-b border-gray pb-4 max-[480px]:mb-3 max-[480px]:pb-3'>
                                <h3 className='text-[28px] leading-[150%] font-bold tracking-[-0.56px] max-[480px]:text-[23px]'>
                                    Still have a question?
                                </h3>
                            </div>
                            <p className='text-ink'>
                                Tell me about your project and I will reply with an honest take on scope, timing and fit.
                            </p>
                        </div>
                        <div className='flex flex-wrap gap-3'>
                            <SiteButton href='/contact' variant='dark' arrow>
                                Send a message
                            </SiteButton>
                            <SiteButton href={SITE.calendly} variant='outline'>
                                Book a call
                            </SiteButton>
                        </div>
                    </div>
                    <FaqAccordion />
                </div>
            </div>
        </section>
    );
}
