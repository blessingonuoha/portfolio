import type { ReactNode } from 'react';

/**
 * Template "inner-banner" for portfolio pages: left-aligned, no dashed rule,
 * `margin-top: 84px` under the fixed nav then the standard section padding.
 * `titleClassName` lets the details page use the 80/48/38/28px title.
 */
export function ProjectBanner({
    title,
    description,
    titleClassName,
    children,
    belowDescription,
    paddingBottomNone,
}: {
    title: ReactNode;
    description: ReactNode;
    titleClassName?: string;
    children?: ReactNode;
    belowDescription?: ReactNode;
    paddingBottomNone?: boolean;
}) {
    return (
        <section
            className={`section inner-banner pt-[calc(var(--nav-h)+var(--section-gap))] ${paddingBottomNone ? 'pb-0' : ''}`}
        >
            <div className='container-r'>
                <div>
                    <h1 className={`inner-banner-title !mb-3 ${titleClassName ?? ''}`}>{title}</h1>
                    <p className='text-[28px] leading-[150%] tracking-[-0.56px] text-gray max-[992px]:text-[20px] max-[768px]:text-[18px] max-[480px]:text-[17px]'>{description}</p>
                </div>
                {belowDescription}
                {children}
            </div>
        </section>
    );
}
