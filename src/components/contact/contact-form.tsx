'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SITE } from '@/lib/content';
import { SectionHeader } from '@/components/site/section-header';
import { cn } from '@/lib/utils';

type Values = { name: string; email: string; phone: string; budget: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: '', email: '', phone: '', budget: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
    const e: Errors = {};
    if (!v.name.trim()) e.name = 'Please enter your name.';
    if (!v.email.trim()) e.email = 'Please enter your email.';
    else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
    if (!v.budget.trim()) e.budget = 'Please tell me your budget.';
    if (!v.message.trim()) e.message = 'Please write a short message.';
    return e;
}

function buildMailto(v: Values) {
    const subject = `Project inquiry from ${v.name.trim()}`;
    const lines = [
        `Name: ${v.name.trim()}`,
        `Email: ${v.email.trim()}`,
        ...(v.phone.trim() ? [`Phone: ${v.phone.trim()}`] : []),
        `Budget: ${v.budget.trim()}`,
        '',
        'Inquiry:',
        v.message.trim(),
    ];
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

const fieldBase =
    'block w-full rounded-xl border border-ink/20 bg-white px-[18px] text-[14px] text-[#5b5e62] placeholder:text-[#5b5e62] outline-none transition-colors focus:border-ink focus-visible:ring-2 focus-visible:ring-ink/40 max-[992px]:px-[14px] aria-[invalid=true]:border-red-600';
const inputCls = cn(fieldBase, 'h-[52px] max-[992px]:h-12 max-[480px]:h-[46px] max-[480px]:rounded-[10px]');
const textareaCls = cn(
    fieldBase,
    'min-h-[195px] resize-y py-4 max-[992px]:min-h-[180px] max-[480px]:min-h-[140px] max-[480px]:rounded-[10px] max-[480px]:px-3 max-[480px]:py-3',
);
const labelCls = 'mb-[10px] block text-[14px] leading-[150%] font-medium text-ink';

function Field({
    id,
    label,
    error,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div className='w-full'>
            <label htmlFor={id} className={labelCls}>
                {label}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} role='alert' className='mt-2 text-[13px] text-red-700'>
                    {error}
                </p>
            )}
        </div>
    );
}

export function ContactForm() {
    const [values, setValues] = useState<Values>(EMPTY);
    const [errors, setErrors] = useState<Errors>({});
    const [sent, setSent] = useState(false);
    const [failed, setFailed] = useState(false);
    const statusRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (sent) statusRef.current?.focus();
    }, [sent]);

    const set = (k: keyof Values) => (e: { target: { value: string } }) => {
        setValues((p) => ({ ...p, [k]: e.target.value }));
        if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
    };

    const props = (k: keyof Values, id: string) => ({
        id,
        name: k,
        value: values[k],
        onChange: set(k),
        'aria-invalid': errors[k] ? (true as const) : undefined,
        'aria-describedby': errors[k] ? `${id}-error` : undefined,
    });

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFailed(false);
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length > 0) {
            const first = (['name', 'email', 'budget', 'message'] as const).find((k) => found[k]);
            if (first) document.getElementById(`contact-${first}`)?.focus();
            return;
        }
        try {
            window.location.href = buildMailto(values);
            setSent(true);
        } catch {
            setFailed(true);
        }
    };

    return (
        <div className='w-full max-w-[630px] max-[992px]:max-w-full'>
            <div className='mb-6 border-b border-gray pb-6 max-[992px]:text-center'>
                <SectionHeader
                    className='!mb-0 max-[992px]:justify-center'
                    subtitle='Get in touch'
                    title='Send Your Message'
                />
            </div>

            {sent ? (
                <div role='status' ref={statusRef} tabIndex={-1} className='rounded-xl bg-white p-6 text-center outline-none'>
                    <p className='mb-2 text-[20px] font-bold text-ink'>Thanks, your email draft is ready.</p>
                    <p className='text-[14px] leading-[150%] text-gray'>
                        This site has no server, so your message was not sent yet. It opened a pre-filled draft in your
                        mail app. Press send there to deliver it to {SITE.email}. Nothing happened? Email me directly at{' '}
                        <a className='underline' href={`mailto:${SITE.email}`}>
                            {SITE.email}
                        </a>
                        .
                    </p>
                    <button
                        type='button'
                        onClick={() => {
                            setValues(EMPTY);
                            setErrors({});
                            setSent(false);
                        }}
                        className='mt-4 rounded-[5px] text-[14px] font-medium text-ink underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink'
                    >
                        Write another message
                    </button>
                </div>
            ) : (
                <form onSubmit={onSubmit} noValidate className='flex flex-col gap-[22px] max-[992px]:gap-4'>
                    <div className='flex justify-between gap-[30px] max-[992px]:gap-4 max-[480px]:flex-col max-[480px]:gap-[10px]'>
                        <Field id='contact-name' label='Name*' error={errors.name}>
                            <input {...props('name', 'contact-name')} type='text' autoComplete='name' maxLength={256} placeholder='Your full name' className={inputCls} />
                        </Field>
                        <Field id='contact-email' label='Email*' error={errors.email}>
                            <input {...props('email', 'contact-email')} type='email' autoComplete='email' maxLength={256} placeholder='example@domain.com' className={inputCls} />
                        </Field>
                    </div>
                    <div className='flex justify-between gap-[30px] max-[992px]:gap-4 max-[480px]:flex-col max-[480px]:gap-[10px]'>
                        <Field id='contact-phone' label='Phone Number (optional)'>
                            <input {...props('phone', 'contact-phone')} type='tel' autoComplete='tel' maxLength={256} placeholder='Optional' className={inputCls} />
                        </Field>
                        <Field id='contact-budget' label='Budget*' error={errors.budget}>
                            <input {...props('budget', 'contact-budget')} type='text' maxLength={256} placeholder='Type your budget' className={inputCls} />
                        </Field>
                    </div>
                    <Field id='contact-message' label='Inquiry about*' error={errors.message}>
                        <textarea {...props('message', 'contact-message')} maxLength={5000} placeholder='Write your message' className={textareaCls} />
                    </Field>
                    <div>
                        <button
                            type='submit'
                            className='group/btn h-[55px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-[5px] bg-ink px-6 text-[18px] text-white max-[992px]:h-12 max-[992px]:px-5 max-[480px]:h-[46px]'
                        >
                            <span className='relative flex overflow-hidden'>
                                <span className='block transition-transform duration-300 ease-out group-hover/btn:-translate-y-full'>
                                    Send Message
                                </span>
                                <span
                                    aria-hidden
                                    className='absolute inset-x-0 top-full block transition-transform duration-300 ease-out group-hover/btn:-translate-y-full'
                                >
                                    Send Message
                                </span>
                            </span>
                        </button>
                        <p className='mt-3 text-[13px] leading-[150%] text-gray'>
                            There is no server behind this form. Sending opens a pre-filled email in your mail app,
                            addressed to {SITE.email}, for you to review and send.
                        </p>
                        {failed && (
                            <p role='alert' className='mt-2 rounded-lg bg-[#ffdede] p-3 text-[14px] text-red-800'>
                                Oops! Something went wrong while opening your mail app. Please email me at {SITE.email}.
                            </p>
                        )}
                    </div>
                </form>
            )}
        </div>
    );
}
