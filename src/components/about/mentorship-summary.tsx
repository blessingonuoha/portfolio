'use client';

import { useEffect, useRef } from 'react';

/** Summary line; the organisation name gets an orange highlighter sweep when it scrolls into view. */
export function MentorshipSummary({ text, highlight, className }: { text: string; highlight: string; className?: string }) {
    const ref = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('in');
                    io.disconnect();
                }
            },
            { threshold: 0.6 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const at = text.indexOf(highlight);
    return (
        <p ref={ref} className={className}>
            {at < 0 ? (
                text
            ) : (
                <>
                    {text.slice(0, at)}
                    <mark className='hl-sweep'>{highlight}</mark>
                    {text.slice(at + highlight.length)}
                </>
            )}
        </p>
    );
}
