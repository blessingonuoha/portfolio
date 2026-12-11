import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Template `.section-title-wrapper`: centred (or left) subtitle chip, big
 * title and grey lead, 60/50/40px below.
 */
export function SectionTitle({
    subtitle,
    title,
    description,
    white,
    align = 'center',
    className,
}: {
    subtitle: string;
    title: ReactNode;
    description?: ReactNode;
    white?: boolean;
    align?: 'center' | 'left';
    className?: string;
}) {
    const center = align === 'center';
    return (
        <div className={cn('mb-[60px] max-lg:mb-[50px] max-md:mb-10', center ? 'text-center' : 'text-left max-lg:text-center', className)}>
            <div className={cn('mb-3 flex flex-col max-md:mb-[10px]', center ? 'items-center' : 'items-start max-lg:items-center')}>
                <div className={cn('flex items-center gap-1 rounded-[4px] px-[6px] py-1', white ? 'bg-[#f6f6f61a]' : 'bg-soft')}>
                    <span aria-hidden className='size-[6px] rounded-full bg-coral' />
                    <span className={cn('section-subtitle', white && '!text-white')}>{subtitle}</span>
                </div>
            </div>
            <h2 className={cn('section-title', white && 'white')}>{title}</h2>
            {description && (
                <p className={cn('section-description', center && 'mx-auto max-w-[620px]', white && '!text-white/70')}>
                    {description}
                </p>
            )}
        </div>
    );
}
