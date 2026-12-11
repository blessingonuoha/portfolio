'use client';

import Script from 'next/script';
import type { ReactNode } from 'react';

declare global {
    interface Window {
        Calendly?: { initPopupWidget: (options: { url: string }) => void };
    }
}

/** Opens the Calendly popup; falls back to a normal link if the widget has not loaded. */
export function CalendlyLink({ url, className, children }: { url: string; className?: string; children: ReactNode }) {
    return (
        <>
            <link rel='stylesheet' href='https://assets.calendly.com/assets/external/widget.css' />
            <Script src='https://assets.calendly.com/assets/external/widget.js' strategy='lazyOnload' />
            <a
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                className={className}
                onClick={(e) => {
                    if (window.Calendly) {
                        e.preventDefault();
                        window.Calendly.initPopupWidget({ url });
                    }
                }}
            >
                {children}
            </a>
        </>
    );
}
