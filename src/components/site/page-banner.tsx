import type { ReactNode } from 'react';

/**
 * Template "inner-banner": left-aligned display title (120px / -2.4px) with a
 * 28px bold lead underneath. Spacing and sizes step down at 991 / 767 / 479
 * exactly as in the template CSS (margin-top 84→80→68→59, padding 80→60→50).
 * Breakpoints use +1px because Tailwind v4's max-[Npx] is exclusive while the
 * template's max-width:Npx is inclusive.
 */
export function PageBanner({ title, description }: { title: ReactNode; description?: ReactNode }) {
    return (
        <section className='section inner-banner mt-[84px] max-[992px]:mt-[80px] max-[992px]:!py-20 max-[768px]:mt-[68px] max-[768px]:!py-[60px] max-[480px]:mt-[59px] max-[480px]:!py-[50px]'>
            <div className='container-r'>
                <div className='max-w-[1100px]'>
                    <h1 className='mb-3 text-[120px] leading-[130%] font-bold tracking-[-2.4px] max-[992px]:mb-[10px] max-[992px]:text-[72px] max-[992px]:tracking-[-1px] max-[768px]:text-[52px] max-[768px]:tracking-[-0.6px] max-[480px]:text-[36px]'>
                        {title}
                    </h1>
                    {description && (
                        <p className='max-w-[820px] text-[28px] leading-[150%] font-medium tracking-[-0.56px] text-gray max-[992px]:text-[22px] max-[992px]:leading-[140%] max-[768px]:text-[20px] max-[768px]:tracking-[-0.2px] max-[480px]:text-[17px]'>
                            {description}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}
