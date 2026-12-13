'use client';

import * as React from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { Popover } from 'radix-ui';
import * as RPNInput from 'react-phone-number-input';
import { cn } from '@/lib/utils';

/**
 * Country-code + national-number phone field (same technique as the Myora admin):
 * the user picks a country, types only digits, and the value emitted is the
 * full E.164 number (`+2348012345678`), or bare digits when no country is
 * picked yet so validation can flag the missing dialling code.
 */
export type PhoneData = {
    fullNumber: string;
    phoneNumber: string;
    dialCode: string;
    country: RPNInput.Country | undefined;
};

type Props = {
    id?: string;
    name?: string;
    value?: string;
    onChange?: (data: PhoneData) => void;
    placeholder?: string;
    inputClassName?: string;
    className?: string;
    'aria-invalid'?: boolean;
    'aria-describedby'?: string;
};

function parseValue(value: string | undefined): { country: RPNInput.Country | undefined; national: string } {
    if (value) {
        try {
            const parsed = RPNInput.parsePhoneNumber(value);
            if (parsed?.country) return { country: parsed.country, national: String(parsed.nationalNumber ?? '') };
        } catch {
            /* fall through */
        }
    }
    return { country: undefined, national: value ? value.replace(/\D/g, '') : '' };
}

const flag = (code: string) => [...code.toUpperCase()].map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65)).join('');

let names: Intl.DisplayNames | null = null;
const countryName = (c: string) => {
    try {
        names ??= new Intl.DisplayNames(['en'], { type: 'region' });
        return names.of(c) ?? c;
    } catch {
        return c;
    }
};

export function PhoneInput({ id, name, value, onChange, placeholder = 'Optional', inputClassName, className, ...aria }: Props) {
    const parsed = React.useMemo(() => parseValue(value), [value]);
    const [country, setCountry] = React.useState(parsed.country);
    const [national, setNational] = React.useState(parsed.national);
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState('');

    // Re-sync when the parent resets or replaces the value, adjusting during render.
    const [prev, setPrev] = React.useState(parsed);
    if (parsed.country !== prev.country || parsed.national !== prev.national) {
        setPrev(parsed);
        if (parsed.country) setCountry(parsed.country);
        setNational(parsed.national);
    }

    const emit = (c: RPNInput.Country | undefined, n: string) => {
        const dialCode = c ? `+${RPNInput.getCountryCallingCode(c)}` : '';
        onChange?.({ fullNumber: n ? `${dialCode}${n}` : '', phoneNumber: n, dialCode, country: c });
    };

    const options = React.useMemo(
        () => RPNInput.getCountries().map((c) => ({ code: c, label: countryName(c), dial: RPNInput.getCountryCallingCode(c) })),
        [],
    );
    const shown = React.useMemo(() => {
        const q = query.trim().toLowerCase().replace(/^\+/, '');
        if (!q) return options;
        return options.filter((o) => o.label.toLowerCase().includes(q) || o.code.toLowerCase() === q || o.dial.startsWith(q));
    }, [options, query]);

    return (
        <div
            className={cn(
                'flex h-[52px] rounded-xl border border-ink/20 bg-white transition-colors focus-within:border-coral max-[992px]:h-12 max-[480px]:h-[46px] max-[480px]:rounded-[10px]',
                aria['aria-invalid'] && 'border-red-600',
                className,
            )}
        >
            <Popover.Root
                open={open}
                onOpenChange={(o) => {
                    setOpen(o);
                    if (!o) setQuery('');
                }}
            >
                <Popover.Trigger
                    type='button'
                    aria-label='Select country code'
                    className='flex h-full shrink-0 cursor-pointer items-center gap-1.5 rounded-s-xl border-e border-ink/20 px-3 text-[14px] text-ink outline-none transition-colors hover:bg-[#f6f6f6] focus-visible:!outline-none max-[480px]:rounded-s-[10px]'
                >
                    <span aria-hidden className='text-base leading-none'>
                        {country ? flag(country) : '🌐'}
                    </span>
                    <span className='font-medium'>{country ? `+${RPNInput.getCountryCallingCode(country)}` : 'Code'}</span>
                    <ChevronDown aria-hidden className='size-4 opacity-60' />
                </Popover.Trigger>
                <Popover.Portal>
                    <Popover.Content
                        align='start'
                        sideOffset={6}
                        className='z-[100] w-[300px] overflow-hidden rounded-xl border border-ink/20 bg-white shadow-lg'
                    >
                        <div className='flex items-center gap-2 border-b border-ink/10 px-3'>
                            <Search aria-hidden className='size-4 shrink-0 opacity-50' />
                            <input
                                autoFocus
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder='Search country or code...'
                                className='h-10 w-full bg-transparent text-[14px] outline-none focus-visible:!outline-none placeholder:text-[#5b5e62]'
                            />
                        </div>
                        <div className='max-h-[260px] overflow-y-auto py-1'>
                            {shown.length === 0 ? (
                                <p className='py-6 text-center text-[14px] text-[#5b5e62]'>No country found.</p>
                            ) : (
                                shown.map((o) => (
                                    <button
                                        key={o.code}
                                        type='button'
                                        onClick={() => {
                                            setCountry(o.code);
                                            setOpen(false);
                                            emit(o.code, national);
                                        }}
                                        className={cn(
                                            'flex h-9 w-full cursor-pointer items-center gap-2 px-3 text-left text-[14px] transition-colors hover:bg-[#f6f6f6]',
                                            o.code === country && 'bg-[#f6f6f6] font-medium',
                                        )}
                                    >
                                        <span aria-hidden>{flag(o.code)}</span>
                                        <span className='flex-1 truncate'>{o.label}</span>
                                        <span className='text-[12px] text-ink/50'>+{o.dial}</span>
                                    </button>
                                ))
                            )}
                        </div>
                    </Popover.Content>
                </Popover.Portal>
            </Popover.Root>
            <input
                {...aria}
                id={id}
                name={name}
                type='tel'
                inputMode='numeric'
                autoComplete='tel-national'
                maxLength={15}
                value={national}
                placeholder={placeholder}
                onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '');
                    setNational(digits);
                    emit(country, digits);
                }}
                className={cn(
                    'h-full min-w-0 flex-1 rounded-e-xl bg-transparent px-[18px] text-[14px] text-[#5b5e62] outline-none placeholder:text-[#5b5e62] focus-visible:!outline-none max-[992px]:px-[14px]',
                    inputClassName,
                )}
            />
        </div>
    );
}
