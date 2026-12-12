import { Quote } from 'lucide-react';
import { SectionHeader } from '@/components/site/section-header';
import { MentorshipSummary } from '@/components/about/mentorship-summary';
import { SiteButton } from '@/components/site/site-button';
import { MENTORING } from '@/lib/content';

function Note({ note }: { note: (typeof MENTORING.notes)[number] }) {
    return (
        <figure className='rounded-[20px] bg-soft p-8 max-md:rounded-2xl max-md:p-5'>
            <Quote className='mb-4 size-6 text-coral' aria-hidden />
            <blockquote className='text-[18px] leading-[155%] text-ink max-md:text-[16px]'>“{note.quote}”</blockquote>
            <figcaption className='mt-5 border-t border-dashed border-[#17171733] pt-4'>
                <p className='text-[17px] leading-[140%] font-semibold text-ink'>{note.name}</p>
                <p className='text-[15px] leading-[140%] text-gray'>{note.title}</p>
            </figcaption>
        </figure>
    );
}

/** Volunteer mentoring at Rewriting the Code, with real, named thank-you notes in a vertical, looping train. */
export function Mentorship() {
    return (
        <section className='section pb-0' aria-labelledby='mentorship-title'>
            <div className='container-r'>
                <div className='grid grid-cols-[1fr_1.1fr] items-center gap-14 max-[992px]:grid-cols-1 max-[992px]:gap-10'>
                    <div>
                        <SectionHeader
                            className='!mb-6'
                            subtitle='Mentorship'
                            title={<span id='mentorship-title'>Giving back through mentoring</span>}
                        />
                        <MentorshipSummary
                            className='mb-4 text-[20px] leading-[150%] font-medium text-ink max-md:text-[18px]'
                            text={MENTORING.summary}
                            highlight={MENTORING.org}
                        />
                        <p className='mb-8 text-[18px] leading-[150%] text-gray max-md:text-[16px]'>{MENTORING.detail}</p>
                        <SiteButton href={MENTORING.url} variant='dark' arrow external>
                            Visit Rewriting the Code
                        </SiteButton>
                    </div>
                    <div className='notes-train-v h-[560px] max-md:h-[480px]'>
                        <div className='notes-train-v-track'>
                            {[0, 1].map((copy) => (
                                <div key={copy} className='notes-train-v-set' aria-hidden={copy === 1 || undefined}>
                                    {MENTORING.notes.map((note) => (
                                        <Note key={note.name} note={note} />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
