import { Pinwheel } from '@/components/site/pinwheel';
import { SectionHeader } from '@/components/site/section-header';
import { EDUCATION, EXPERIENCE } from '@/lib/content';

/** Work history and education, straight from the CV. */
export function ExperienceTimeline() {
    return (
        <section className='section relative pb-0' aria-labelledby='experience-title'>
            {/* Pinned to the viewport while this section is on screen; the clip ends them where Mentorship begins. */}
            <div className='pointer-events-none absolute inset-0 [clip-path:inset(0)]' aria-hidden>
                <div className='fixed top-[90px] left-[10px] size-[480px] max-md:top-[80px] max-md:-left-[110px] max-md:size-[300px]'>
                    <Pinwheel className='pinwheel-spin size-full' />
                </div>
                <div className='fixed top-[440px] right-[20px] size-[480px] max-md:top-[520px] max-md:-right-[110px] max-md:size-[300px]'>
                    <Pinwheel className='pinwheel-spin pinwheel-spin-rev size-full' />
                </div>
            </div>
            <div className='container-r relative'>
                <SectionHeader
                    className='justify-center text-center [&_p]:mx-auto'
                    subtitle='Experience'
                    title={<span id='experience-title'>Where I have shipped</span>}
                    description='Recent roles and the outcomes they delivered.'
                />
                <ol className='mx-auto flex max-w-[900px] flex-col'>
                    {EXPERIENCE.map((role) => (
                        <li
                            key={`${role.company}-${role.period}`}
                            className='grid grid-cols-[240px_1fr] gap-10 border-t border-dashed border-[#17171733] py-10 max-[768px]:grid-cols-1 max-[768px]:gap-4 max-[768px]:py-7'
                        >
                            <div>
                                <p className='text-[16px] font-medium text-coral'>{role.period}</p>
                                <p className='mt-1 text-[16px] text-gray'>{role.place}</p>
                            </div>
                            <div>
                                <h3 className='text-[26px] leading-[130%] font-bold tracking-[-0.5px] max-md:text-[22px]'>
                                    {role.title} <span className='text-gray'>· {role.company}</span>
                                </h3>
                                <ul className='mt-4 flex list-disc flex-col gap-3 pl-5 text-[17px] leading-[150%] text-gray marker:text-coral max-md:text-[16px]'>
                                    {role.bullets.map((b) => (
                                        <li key={b}>{b}</li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                    <li className='grid grid-cols-[240px_1fr] gap-10 border-y border-dashed border-[#17171733] py-10 max-[768px]:grid-cols-1 max-[768px]:gap-4 max-[768px]:py-7'>
                        <div>
                            <p className='text-[16px] font-medium text-coral'>{EDUCATION.period}</p>
                            <p className='mt-1 text-[16px] text-gray'>Education</p>
                        </div>
                        <div>
                            <h3 className='text-[26px] leading-[130%] font-bold tracking-[-0.5px] max-md:text-[22px]'>{EDUCATION.school}</h3>
                            <p className='mt-2 text-[17px] text-gray'>{EDUCATION.degree}</p>
                        </div>
                    </li>
                </ol>
            </div>
        </section>
    );
}
