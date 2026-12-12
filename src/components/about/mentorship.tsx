import { Quote } from 'lucide-react';
import { SectionHeader } from '@/components/site/section-header';
import { SiteButton } from '@/components/site/site-button';
import { Ticker } from '@/components/site/ticker';
import { MENTORING } from '@/lib/content';

/** Volunteer mentoring at Rewriting the Code, with real, named thank-you notes in a continuous train. */
export function Mentorship() {
    return (
        <section className='section pb-0' aria-labelledby='mentorship-title'>
            <div className='container-r'>
                <div className='grid grid-cols-[1fr_1.1fr] items-end gap-14 max-[992px]:grid-cols-1 max-[992px]:gap-8'>
                    <SectionHeader
                        className='!mb-0'
                        subtitle='Mentorship'
                        title={<span id='mentorship-title'>Giving back through mentoring</span>}
                    />
                    <div>
                        <p className='mb-3 text-[20px] leading-[150%] font-medium text-ink max-md:text-[18px]'>{MENTORING.summary}</p>
                        <p className='mb-6 text-[18px] leading-[150%] text-gray max-md:text-[16px]'>{MENTORING.detail}</p>
                        <SiteButton href={MENTORING.url} variant='dark' arrow external>
                            Visit Rewriting the Code
                        </SiteButton>
                    </div>
                </div>
            </div>
            <div className='notes-train mt-14 max-md:mt-10'>
                <Ticker duration={45} innerClassName='items-stretch'>
                    {MENTORING.notes.map((note) => (
                        <figure
                            key={note.name}
                            className='mr-5 flex h-[360px] w-[440px] flex-none flex-col rounded-[20px] bg-soft p-8 max-md:h-[440px] max-md:w-[300px] max-md:rounded-2xl max-md:p-5'
                        >
                            <Quote className='mb-4 size-6 flex-none text-coral' aria-hidden />
                            <blockquote className='text-[18px] leading-[155%] text-ink max-md:text-[16px]'>“{note.quote}”</blockquote>
                            <figcaption className='mt-auto border-t border-dashed border-[#17171733] pt-4'>
                                <p className='text-[17px] leading-[140%] font-semibold text-ink'>{note.name}</p>
                                <p className='text-[15px] leading-[140%] text-gray'>{note.title}</p>
                            </figcaption>
                        </figure>
                    ))}
                </Ticker>
            </div>
        </section>
    );
}
