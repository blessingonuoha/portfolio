'use client';

import type { ReactNode } from 'react';
import { loadCalendly, openCalendlyPopup } from '@/lib/calendly';

/** Opens the Calendly booking popup in-page; falls back to a new tab if the widget cannot load. */
export function CalendlyLink({ url, className, children }: { url: string; className?: string; children: ReactNode }) {
    const warm = () => void loadCalendly().catch(() => {});
    return (
        <a
            href={url}
            target='_blank'
            rel='noopener noreferrer'
            className={className}
            onPointerEnter={warm}
            onFocus={warm}
            onClick={(e) => openCalendlyPopup(e, url)}
        >
            {children}
        </a>
    );
}
