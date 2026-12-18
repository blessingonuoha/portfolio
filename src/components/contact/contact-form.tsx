'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SITE } from '@/lib/content';
import { SectionHeader } from '@/components/site/section-header';
import { PhoneInput } from '@/components/site/phone-input';
import { StaggerList } from '@/components/site/stagger-list';
import { cn } from '@/lib/utils';

type Values = { name: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: '', email: '', phone: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+[1-9]\d{6,14}$/;

function validate(v: Values): Errors {
    const e: Errors = {};
    if (!v.name.trim()) e.name = 'Please enter your name.';
    if (!v.email.trim()) e.email = 'Please enter your email.';
    else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
    if (v.phone.trim() && !PHONE_RE.test(v.phone.trim()))
        e.phone = 'Pick a country code and enter a valid phone number.';
    if (!v.message.trim()) e.message = 'Please write a short message.';
    return e;
}

const fieldBase =
    'block w-full rounded-xl border border-ink/20 bg-[#fbf1ea] px-[18px] text-[14px] text-[#5b5e62] placeholder:text-[#5b5e62] outline-none transition-colors focus:border-coral focus-visible:!outline-none max-[992px]:px-[14px] aria-[invalid=true]:border-red-600';
const inputCls = cn(fieldBase, 'h-12 max-[992px]:h-12 max-[480px]:h-[46px] max-[480px]:rounded-[10px]');
const textareaCls = cn(
    fieldBase,
    'min-h-[120px] resize-y py-4 max-[992px]:min-h-[140px] max-[480px]:min-h-[140px] max-[480px]:rounded-[10px] max-[480px]:px-3 max-[480px]:py-3',
);
const labelCls = 'mb-[10px] block text-[14px] leading-[150%] font-medium text-white';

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
        <div className='stagger-item w-full'>
            <label htmlFor={id} className={labelCls}>
                {label}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} role='alert' className='mt-2 text-[13px] text-red-300'>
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
    const [sending, setSending] = useState(false);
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

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (sending) return;
        setFailed(false);
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length > 0) {
            const first = (['name', 'email', 'phone', 'message'] as const).find((k) => found[k]);
            if (first) document.getElementById(`contact-${first}`)?.focus();
            return;
        }
        setSending(true);
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...values, website: new FormData(e.currentTarget).get('website') ?? '' }),
            });
            if (!res.ok) throw new Error('send failed');
            setSent(true);
        } catch {
            setFailed(true);
        } finally {
            setSending(false);
        }
    };

    return (
        <StaggerList as='div' className='w-full max-w-[630px] max-[992px]:max-w-full'>
            <div className='stagger-item mb-5 border-b border-white/20 pb-5 max-[992px]:text-center'>
                <SectionHeader
                    className='!mb-0 max-[992px]:justify-center'
                    white
                    subtitle='Get in touch'
                    title='Send Your Message'
                />
            </div>

            {sent ? (
                <div role='status' ref={statusRef} tabIndex={-1} className='rounded-xl bg-white p-6 text-center outline-none'>
                    <p className='mb-2 text-[20px] font-bold text-ink'>Thanks, your message is on its way.</p>
                    <p className='text-[14px] leading-[150%] text-gray'>
                        I received your message and will reply to {values.email.trim()} soon.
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
                <form onSubmit={onSubmit} noValidate className='relative flex flex-col gap-4'>
                    <div className='flex justify-between gap-[30px] max-[992px]:gap-4 max-[480px]:flex-col max-[480px]:gap-[10px]'>
                        <Field id='contact-name' label='Name*' error={errors.name}>
                            <input {...props('name', 'contact-name')} type='text' autoComplete='name' maxLength={256} placeholder='Your full name' className={inputCls} />
                        </Field>
                        <Field id='contact-email' label='Email*' error={errors.email}>
                            <input {...props('email', 'contact-email')} type='email' autoComplete='email' maxLength={256} placeholder='example@domain.com' className={inputCls} />
                        </Field>
                    </div>
                    <div className='flex justify-between gap-[30px] max-[992px]:gap-4 max-[480px]:flex-col max-[480px]:gap-[10px]'>
                        <Field id='contact-phone' label='Phone Number (optional)' error={errors.phone}>
                            <PhoneInput
                                id='contact-phone'
                                name='phone'
                                value={values.phone}
                                onChange={(p) => {
                                    setValues((v) => ({ ...v, phone: p.fullNumber }));
                                    if (errors.phone) setErrors((v) => ({ ...v, phone: undefined }));
                                }}
                                aria-invalid={errors.phone ? true : undefined}
                                aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                            />
                        </Field>
                    </div>
                    <input type='text' name='website' tabIndex={-1} autoComplete='off' aria-hidden className='absolute -left-[9999px] h-0 w-0 opacity-0' />
                    <Field id='contact-message' label='Inquiry about*' error={errors.message}>
                        <textarea {...props('message', 'contact-message')} maxLength={5000} placeholder='Write your message' className={textareaCls} />
                    </Field>
                    <div className='stagger-item'>
                        <button
                            type='submit'
                            disabled={sending}
                            className='group/btn h-[55px] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-[5px] bg-coral px-6 text-[18px] text-ink max-[992px]:h-12 max-[992px]:px-5 max-[480px]:h-[46px]'
                        >
                            <span className='relative flex overflow-hidden'>
                                <span className='block transition-transform duration-300 ease-out group-hover/btn:-translate-y-full'>
                                    {sending ? 'Sending...' : 'Send Message'}
                                </span>
                                <span
                                    aria-hidden
                                    className='absolute inset-x-0 top-full block transition-transform duration-300 ease-out group-hover/btn:-translate-y-full'
                                >
                                    Send Message
                                </span>
                            </span>
                        </button>
                        {failed && (
                            <p role='alert' className='mt-2 rounded-lg bg-[#ffdede] p-3 text-[14px] text-red-800'>
                                Oops! Your message could not be sent. Please try again or email me at {SITE.email}.
                            </p>
                        )}
                    </div>
                </form>
            )}
        </StaggerList>
    );
}
