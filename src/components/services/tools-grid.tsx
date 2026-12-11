import { SectionHeader } from '@/components/site/section-header';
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
                <ul className='grid grid-cols-3 gap-5 max-[992px]:grid-cols-2 max-[768px]:gap-2 max-[480px]:grid-cols-1'>
                    {SKILL_GROUPS.map((group) => (
                        <li
                            key={group.title}
                            className='group rounded-[20px] border border-black/10 bg-soft p-7 transition-colors duration-500 hover:bg-ink max-[768px]:rounded-xl max-[768px]:p-5'
                        >
                            <h3 className='mb-4 text-[24px] leading-[150%] font-bold tracking-[-0.48px] transition-colors duration-500 group-hover:text-white'>
                                {group.title}
                            </h3>
                            <ul className='flex flex-wrap gap-2'>
                                {group.items.map((item) => (
                                    <li
                                        key={item}
                                        className='rounded-full border border-black/10 bg-white px-3 py-1 text-[15px] text-gray'
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
