import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Template section heading: small subtitle chip, big title, grey lead. */
export function SectionHeader({
    subtitle,
    title,
    description,
    white,
    className,
    action,
}: {
    subtitle: string;
    title: ReactNode;
    description?: ReactNode;
    white?: boolean;
    className?: string;
    action?: ReactNode;
}) {
    return (
        <div className={cn('mb-14 flex flex-wrap items-end justify-between gap-6 max-md:mb-10', className)}>
            <div className='max-w-[720px]'>
                <div
                    className={cn(
                        'mb-3 inline-flex items-center gap-2 border px-[11px] py-[6px]',
                        white ? 'border-white/20' : 'border-ink/10',
                    )}
                >
                    <span aria-hidden className='size-[6px] rounded-full bg-coral' />
                    <span className={cn('section-subtitle', white && '!text-white')}>{subtitle}</span>
                </div>
                <h2 className={cn('section-title block', white && 'white')}>{title}</h2>
                {description && (
                    <p className={cn('section-description max-w-[620px]', white && '!text-white/70')}>{description}</p>
                )}
            </div>
            {action}
        </div>
    );
}
