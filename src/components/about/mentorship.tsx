import { Quote } from 'lucide-react';
import { SectionHeader } from '@/components/site/section-header';
import { SiteButton } from '@/components/site/site-button';
import { MENTORING } from '@/lib/content';

/** Volunteer mentoring at Rewriting the Code, with real, named thank-you notes from mentees. */
export function Mentorship() {
    return (
        <section className='section pb-0' aria-labelledby='mentorship-title'>
            <div className='container-r'>
                <div className='grid grid-cols-[1fr_1.1fr] items-start gap-14 max-[992px]:grid-cols-1 max-[992px]:gap-10'>
                    <div>
                        <SectionHeader
                            className='!mb-6'
                            subtitle='Mentorship'
                            title={<span id='mentorship-title'>Giving back through mentoring</span>}
                        />
                        <p className='mb-4 text-[20px] leading-[150%] font-medium text-ink max-md:text-[18px]'>{MENTORING.summary}</p>
                        <p className='mb-8 text-[18px] leading-[150%] text-gray max-md:text-[16px]'>{MENTORING.detail}</p>
                        <SiteButton href={MENTORING.url} variant='dark' arrow external>
                            Visit Rewriting the Code
                        </SiteButton>
                    </div>
                    <ul className='flex flex-col gap-5'>
                        {MENTORING.notes.map((note) => (
                            <li key={note.name} className='rounded-[20px] bg-soft p-8 max-md:rounded-2xl max-md:p-5'>
                                <Quote className='mb-4 size-6 text-coral' aria-hidden />
                                <blockquote className='text-[18px] leading-[155%] text-ink max-md:text-[16px]'>“{note.quote}”</blockquote>
                                <footer className='mt-5 border-t border-dashed border-[#17171733] pt-4'>
                                    <p className='text-[17px] leading-[140%] font-semibold text-ink'>{note.name}</p>
                                    <p className='text-[15px] leading-[140%] text-gray'>{note.title}</p>
                                </footer>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
