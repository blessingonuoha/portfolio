import { SiteButton } from '@/components/site/site-button';
import { SITE } from '@/lib/content';

/**
 * Template services-page banner: left-aligned display title, lead, two buttons.
 * (The template's wide banner image is a placeholder and is intentionally omitted.)
 */
export function ServicesBanner() {
    return (
        <section className='section inner-banner border-b border-dashed border-line pt-[calc(var(--nav-h)+110px)] pb-[110px] max-[992px]:pt-[calc(var(--nav-h)+80px)] max-[992px]:pb-20 max-[768px]:pt-[calc(var(--nav-h)+60px)] max-[768px]:pb-[60px] max-[480px]:pt-[calc(var(--nav-h)+50px)] max-[480px]:pb-[50px]'>
            <div className='container-r'>
                <h1 className='!text-[120px] !leading-[150%] !tracking-[-2.4px] mb-3 max-[992px]:!text-[72px] max-[992px]:!leading-[130%] max-[992px]:mb-[10px] max-[768px]:!text-[52px] max-[768px]:!tracking-[-1px] max-[480px]:!text-[36px] max-[480px]:!tracking-[-0.6px] inner-banner-title'>
                    Services
                </h1>
                <p className='max-w-[1290px] text-[28px] leading-[150%] font-medium tracking-[-0.56px] text-gray max-[992px]:text-[20px] max-[992px]:leading-[140%] max-[768px]:text-[18px] max-[768px]:tracking-[-0.2px] max-[480px]:text-[17px]'>
                    Frontend, web3 and fullstack engineering for teams that want fast, accessible products.
                </p>
                <div className='flex items-center gap-6 pt-6 max-[480px]:flex-wrap max-[480px]:gap-3 max-[480px]:pt-4'>
                    <SiteButton href='/contact' variant='dark'>
                        Start a Project
                    </SiteButton>
                    <SiteButton href={SITE.calendly} variant='coral'>
                        Book a Free Call
                    </SiteButton>
                </div>
            </div>
        </section>
    );
}
