import { SectionHeader } from '@/components/site/section-header';
import { StaggerList } from '@/components/site/stagger-list';
import { CENTERED_HEADER } from './centered-header';
import { SKILL_GROUPS } from '@/lib/content';

/** Template "CMS technology" slot: the toolbox, grouped, as a card grid. */
export function ToolsGrid() {
    return (
        <section className='section cms-technology'>
            <div className='container-r'>
                <SectionHeader
                    className={`${CENTERED_HEADER} [&>div]:max-w-[680px]`}
                    subtitle='Tools'
                    title='Tools I Use'
                    description='The languages, libraries and services I reach for most, grouped by what they are used for.'
                />
                <StaggerList className='grid grid-cols-3 gap-5 max-[992px]:grid-cols-2 max-[768px]:gap-2 max-[480px]:grid-cols-1'>
                    {SKILL_GROUPS.map((group) => (
                        <li
                            key={group.title}
                            className='stagger-item group rounded-[18px] border border-white/10 bg-[#1c1c1c] p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-coral/60 hover:bg-[#222] max-[768px]:rounded-xl max-[768px]:p-4'
                        >
                            <h3 className='mb-4 text-[22px] leading-[140%] font-bold tracking-[-0.4px] text-white transition-colors duration-300 group-hover:text-coral'>
                                {group.title}
                            </h3>
                            <ul className='flex flex-wrap gap-2'>
                                {group.items.map((item) => (
                                    <li
                                        key={item}
                                        className='rounded-full border border-white/15 px-3 py-1 text-[14px] text-white/70'
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </StaggerList>
            </div>
        </section>
    );
}
