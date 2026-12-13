declare global {
    interface Window {
        Calendly?: { initPopupWidget: (options: { url: string }) => void };
    }
}

const CSS = 'https://assets.calendly.com/assets/external/widget.css';
const JS = 'https://assets.calendly.com/assets/external/widget.js';

export const isCalendlyUrl = (href: string) => /^https:\/\/calendly\.com\//.test(href);

let loading: Promise<void> | null = null;

/** Loads Calendly's widget assets once, on demand. */
export function loadCalendly(): Promise<void> {
    if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
    if (window.Calendly) return Promise.resolve();
    loading ??= new Promise<void>((resolve, reject) => {
        if (!document.querySelector(`link[href="${CSS}"]`)) {
            const l = document.createElement('link');
            l.rel = 'stylesheet';
            l.href = CSS;
            document.head.appendChild(l);
        }
        const s = document.createElement('script');
        s.src = JS;
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => {
            loading = null;
            reject(new Error('Calendly failed to load'));
        };
        document.head.appendChild(s);
    });
    return loading;
}

/**
 * Click handler: opens the Calendly booking popup over the page. If the widget
 * cannot load (blocked, offline) it falls back to opening the link in a new tab.
 */
export function openCalendlyPopup(e: { preventDefault: () => void }, url: string) {
    e.preventDefault();
    loadCalendly()
        .then(() => window.Calendly?.initPopupWidget({ url }))
        .catch(() => window.open(url, '_blank', 'noopener,noreferrer'));
}
