import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { projectSlug, type Project } from '@/lib/content';

/**
 * Template portfolio card (a-14): thumbnail zooms 1 → 1.1 over 1s and a 90px
 * circular "View" button scales/fades in over .4s. Pure CSS via group-hover.
 */
export function PortfolioCard({
    project,
    index = 0,
    className,
    mediaClassName,
}: {
    project: Project;
    index?: number;
    className?: string;
    mediaClassName?: string;
}) {
    const cover = project.images?.[0];
    return (
        <Link href={`/projects/${projectSlug(project)}`} className={cn('group block', className)} aria-label={`${project.title} — view project`}>
            <div className={cn(
                    'relative mb-[18px] aspect-[4/3] overflow-hidden rounded-[20px] bg-soft max-lg:rounded-xl max-md:mb-[10px] max-md:rounded-[10px]',
                    mediaClassName,
                )}>
                {cover ? (
                    <Image
                        src={cover}
                        alt={`${project.title} screenshot`}
                        fill
                        sizes='(max-width: 767px) 100vw, 900px'
                        priority={index === 0}
                        quality={90}
                        className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110 group-hover:duration-1000'
                    />
                ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
                )}
                <span aria-hidden className='absolute inset-0 bg-[#14141433]' />
                <span
                    aria-hidden
                    className='absolute inset-0 m-auto flex size-[90px] scale-0 items-center justify-center rounded-[100px] border border-soft text-[16px] font-medium text-white opacity-0 transition-all duration-[400ms] ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100'
                >
                    View
                </span>
                {/* dark scrim + solid chips keep the caption legible on any screenshot */}
                <span aria-hidden className='absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#141414cc] to-transparent' />
                <div className='absolute inset-x-0 bottom-0 z-[1] flex flex-wrap items-center gap-2 p-5 max-lg:p-3 max-md:gap-[6px] max-md:p-[10px]'>
                    <span className='rounded-full bg-[#141414cc] px-4 py-[7px] text-[15px] leading-none font-medium text-white backdrop-blur-md max-md:px-3 max-md:py-[6px] max-md:text-[12px]'>
                        {project.category}
                    </span>
                    {project.year && (
                        <span className='rounded-full bg-white px-4 py-[7px] text-[15px] leading-none font-bold text-ink max-md:px-3 max-md:py-[6px] max-md:text-[12px]'>
                            {project.year}
                        </span>
                    )}
                </div>
            </div>
            <div className='flex flex-col items-start gap-[10px] px-5 max-md:px-2'>
                <h3 className='text-[28px] leading-[130%] font-bold tracking-[-0.56px] max-md:text-[22px]'>{project.title}</h3>
                <p className='line-clamp-2 text-[16px] text-gray'>{project.description}</p>
            </div>
        </Link>
    );
}
