import { SiteButton } from './site-button';
import { SITE } from '@/lib/content';

/** Template CTA: big white title on a dark rounded card, centred button. */
export function Cta() {
    return (
        <section className='section cta'>
            <div className='container-r'>
                <div className='relative overflow-hidden rounded-[20px] bg-ink px-4 py-[70px] max-md:rounded-[10px] max-md:py-10'>
                    <div
                        aria-hidden
                        className='pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,rgba(255,122,82,0.55),transparent_70%),radial-gradient(50%_70%_at_0%_100%,rgba(255,122,82,0.25),transparent_70%)]'
                    />
                    <div className='relative mx-auto max-w-[775px] text-center'>
                        <div className='mb-20 max-md:mb-6'>
                            <span className='mb-[10px] inline-block text-[18px] font-medium text-white max-sm:text-[15px]'>
                                Have a project in mind? Just let me know!
                            </span>
                            <h2 className='cta-title'>Let’s Start Talk</h2>
                        </div>
                        <div className='flex flex-wrap items-center justify-center gap-4'>
                            <SiteButton href='/contact' variant='coral' arrow>
                                Connect With Me
                            </SiteButton>
                            <SiteButton href={SITE.calendly} variant='white'>
                                Book a call
                            </SiteButton>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
