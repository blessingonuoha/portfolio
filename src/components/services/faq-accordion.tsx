'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { StaggerList } from '@/components/site/stagger-list';
import { FAQS } from './faq-data';

/**
 * Template FAQ accordion: grey rounded rows, plus icon, one open at a time.
 * Height animates via grid-template-rows (0fr -> 1fr): open 600ms / close 500ms outQuart, icon
 * rotates to 225deg over 300ms (template IX2 a-8 / a-9). Disabled for reduced motion.
 */
export function FaqAccordion() {
    const [open, setOpen] = useState<number | null>(0);
    const uid = useId();

    return (
        <StaggerList as='div' className='flex w-full max-w-[826px] flex-col gap-[18px] max-[768px]:gap-4'>
            {FAQS.map((item, i) => {
                const isOpen = open === i;
                const btnId = `${uid}-q-${i}`;
                const panelId = `${uid}-a-${i}`;
                return (
                    <div
                        key={item.question}
                        className='stagger-item rounded-[14px] border-b border-black/10 bg-soft px-7 py-6 max-[768px]:rounded-xl max-[768px]:p-5 max-[480px]:rounded-[10px] max-[480px]:px-3 max-[480px]:py-[15px]'
                    >
                        <h3>
                            <button
                                id={btnId}
                                type='button'
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpen(isOpen ? null : i)}
                                className='flex w-full cursor-pointer items-center justify-between gap-5 rounded text-left text-[20px] leading-[150%] font-bold tracking-[-0.48px] text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral max-[768px]:text-[24px] max-[480px]:items-start max-[480px]:gap-2 max-[480px]:text-[18px] max-[480px]:leading-[130%] max-[480px]:font-medium max-[480px]:tracking-normal'
                            >
                                <span>{item.question}</span>
                                <span
                                    aria-hidden
                                    className={cn(
                                        'flex size-[15px] flex-none items-center justify-center transition-transform duration-300 ease-linear motion-reduce:transition-none max-[480px]:size-[14px]',
                                        isOpen && 'rotate-[225deg]',
                                    )}
                                >
                                    <Plus className='size-full' strokeWidth={2.5} />
                                </span>
                            </button>
                        </h3>
                        <div
                            id={panelId}
                            role='region'
                            aria-labelledby={btnId}
                            inert={!isOpen}
                            className={cn(
                                'grid ease-[cubic-bezier(0.165,0.84,0.44,1)] transition-[grid-template-rows] motion-reduce:transition-none',
                                isOpen ? 'grid-rows-[1fr] duration-[600ms]' : 'grid-rows-[0fr] duration-500',
                            )}
                        >
                            <div className='overflow-hidden'>
                                <div className='pt-[18px] max-[480px]:pt-[15px]'>
                                    <p className='max-w-[850px] border-t border-gray/10 pt-3 text-[16px] leading-[150%] text-gray max-[480px]:text-[14px]'>
                                        {item.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </StaggerList>
    );
}
