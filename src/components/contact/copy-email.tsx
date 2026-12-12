'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyEmail({ email }: { email: string }) {
    const [copied, setCopied] = useState(false);
    const onCopy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard unavailable; the mailto link beside this is the fallback.
        }
    };
    return (
        <>
        <button
            type='button'
            onClick={onCopy}
            aria-label={`Copy email ${email}`}
            className='inline-flex items-center gap-2 rounded-[5px] border border-ink/20 bg-white px-3 py-[6px] text-[14px] text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink'
        >
            {copied ? <Check className='size-4' aria-hidden /> : <Copy className='size-4' aria-hidden />}
            {copied ? 'Copied!' : 'Copy'}
        </button>
        <span role='status' className='sr-only'>
            {copied ? 'Email copied to clipboard' : ''}
        </span>
        </>
    );
}
