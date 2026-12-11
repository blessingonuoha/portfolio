import type { ReactNode } from 'react';

/**
 * Infinite horizontal ticker (template a-12 / a-18 / a-19): three identical
 * copies (as in the template, so >2000px screens never show a gap) translate 0 → -100% linearly, so the loop is seamless. Pure CSS —
 * no JS, honours prefers-reduced-motion via globals.css.
 */
export function Ticker({
    children,
    duration,
    className,
    innerClassName,
}: {
    children: ReactNode;
    /** seconds for one full loop (sponsors 60, tools 30, testimonials 40) */
    duration: number;
    className?: string;
    innerClassName?: string;
}) {
    const style = { '--ticker-duration': `${duration}s` } as React.CSSProperties;
    return (
        <div className={`overflow-hidden ${className ?? ''}`}>
            <div className='ticker-track'>
                <div className={`ticker-inner ${innerClassName ?? ''}`} style={style}>
                    {children}
                </div>
                <div className={`ticker-inner ${innerClassName ?? ''}`} style={style} aria-hidden>
                    {children}
                </div>
                <div className={`ticker-inner ${innerClassName ?? ''}`} style={style} aria-hidden>
                    {children}
                </div>
            </div>
        </div>
    );
}
