import type { Metadata } from 'next';
import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Cta } from '@/components/site/cta';
import { ProjectBanner } from '@/components/projects/project-banner';
import { RevealImage } from '@/components/site/reveal-image';
import { SiteButton } from '@/components/site/site-button';
import { PROJECTS, getProject, projectSlug } from '@/lib/content';
import { cn } from '@/lib/utils';
import { CreamPage } from '@/components/site/cream-page';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
    return PROJECTS.map((p) => ({ slug: projectSlug(p) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) return {};
    return {
        title: `${project.title} — ${project.category}`,
        description: project.description,
        alternates: { canonical: `/projects/${slug}` },
    };
}

/** Grid placement for screen `i` of `n` in the 12-column collage (md and up). Full class strings so Tailwind can see them. */
function collageTile(i: number, n: number): string {
    const group = Math.floor(i / 3);
    const pos = i % 3;
    const inFull = group * 3 + 3 <= n;
    if (inFull) {
        const bigLeft = group % 2 === 0;
        if (pos === 0) return bigLeft ? 'md:col-start-1 md:col-span-7 md:row-span-2' : 'md:col-start-1 md:col-span-5';
        if (pos === 1) return bigLeft ? 'md:col-start-8 md:col-span-5' : 'md:col-start-1 md:col-span-5';
        return bigLeft ? 'md:col-start-8 md:col-span-5' : 'md:col-start-6 md:col-span-7 md:row-span-2';
    }
    const left = n - group * 3;
    if (left === 1) return 'md:col-start-1 md:col-span-12 md:row-span-2';
    return pos === 0 ? 'md:col-start-1 md:col-span-7 md:row-span-2' : 'md:col-start-8 md:col-span-5 md:row-span-2';
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) notFound();

    const index = PROJECTS.findIndex((p) => projectSlug(p) === slug);
    const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    const images = project.images ?? [];
    const [hero, ...screens] = images;
    const liveHost = project.href?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

    const info: { label: string; value: string; href?: string }[] = [
        ...(project.year ? [{ label: 'Year', value: project.year }] : []),
        { label: 'Category', value: project.category },
        ...(project.href && liveHost ? [{ label: 'Website', value: liveHost, href: project.href }] : []),
    ];

    return (
        <CreamPage>
            <ProjectBanner
                title={project.title}
                description={project.description}
                titleClassName='!text-[80px] !tracking-[-1.6px] max-[992px]:!text-[48px] max-[768px]:!text-[38px] max-[480px]:!text-[28px] max-[480px]:!tracking-[-0.5px]'
                belowDescription={
                    <dl className={`mt-12 flex items-stretch ${info.length < 2 ? 'justify-center' : 'justify-between'} rounded-[12px] bg-soft px-12 py-8 max-[992px]:mt-[30px] max-[992px]:flex-wrap max-[992px]:gap-[10px] max-[992px]:rounded-[10px] max-[992px]:p-[15px] max-[768px]:gap-y-4`}>
                        {info.map((item, i) => (
                            <Fragment key={item.label}>
                                {i > 0 && <div aria-hidden className='h-[78px] w-px self-center bg-gray max-[768px]:hidden' />}
                                <div className='text-center max-[992px]:flex-1 max-[992px]:basis-[40%]'>
                                    <dt className='mb-[10px] text-[24px] leading-[150%] font-bold tracking-[-0.48px] text-ink max-[992px]:text-[22px] max-[768px]:mb-[5px] max-[480px]:text-[20px]'>
                                        {item.label}
                                    </dt>
                                    <dd className='text-[20px] leading-[150%] font-bold tracking-[-0.4px] break-words text-gray max-[992px]:text-[16px] max-[768px]:text-[15px]'>
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                className='inline-flex items-center gap-1 underline-offset-4 hover:underline'
                                            >
                                                {item.value}
                                                <ArrowUpRight className='size-[18px]' aria-hidden />
                                            </a>
                                        ) : (
                                            item.value
                                        )}
                                    </dd>
                                </div>
                            </Fragment>
                        ))}
                    </dl>
                }
            />

            <section className='section portfolio-details !pt-0 !pb-0'>
                <div className='container-r'>
                    <div className='mx-auto w-full max-w-[1070px]'>
                        {hero ? (
                            <RevealImage
                                src={hero}
                                alt={`${project.title} — main screen`}
                                width={1600}
                                height={1000}
                                priority
                                sizes='(max-width: 1100px) 100vw, 1070px'
                                className='aspect-[16/10] rounded-[20px] max-[992px]:rounded-[10px] [&_.reveal-img]:!h-full [&_.reveal-img]:object-cover [&_.reveal-img]:object-top'
                            />
                        ) : (
                            <div
                                aria-hidden
                                className={cn('aspect-[16/10] rounded-[20px] bg-gradient-to-br max-[992px]:rounded-[10px]', project.accent)}
                            />
                        )}

                        <div className='mt-[50px] max-[992px]:mt-5 max-[768px]:mt-4'>
                            <h3 className='mb-4 text-[33px] leading-[150%] font-bold tracking-[-0.66px] text-ink max-[768px]:text-[26px] max-[480px]:mb-[10px] max-[480px]:text-[22px]'>
                                About The Project
                            </h3>
                            <p className='mb-4 text-[18px] leading-[160%] text-gray'>{project.description}</p>
                            {project.href && (
                                <div className='mt-6'>
                                    <SiteButton href={project.href} variant='dark' arrow>
                                        Visit Live Site
                                    </SiteButton>
                                </div>
                            )}

                            <h3 className='mt-[50px] mb-4 text-[33px] leading-[150%] font-bold tracking-[-0.66px] text-ink max-[992px]:mt-5 max-[768px]:mt-4 max-[768px]:text-[26px] max-[480px]:mb-[10px] max-[480px]:text-[22px]'>
                                Stack
                            </h3>
                            <ul className='flex flex-wrap gap-2'>
                                {project.tags.map((tag) => (
                                    <li key={tag} className='rounded-full border border-line bg-soft px-4 py-[6px] text-[15px] text-ink'>
                                        {tag}
                                    </li>
                                ))}
                            </ul>

                            {screens.length > 0 && (
                                <>
                                    <h3 className='mt-[50px] mb-4 text-[33px] leading-[150%] font-bold tracking-[-0.66px] text-ink max-[992px]:mt-5 max-[768px]:mt-4 max-[768px]:text-[26px] max-[480px]:mb-[10px] max-[480px]:text-[22px]'>
                                        Screens
                                    </h3>
                                    {/* Collage: 12-column bento. Screens come in groups of three (one tall tile beside two stacked), flipping
                                        side each group; a lone leftover goes full-width, a pair leftover splits 7/5. Single column on mobile. */}
                                    <ul className='grid grid-cols-1 gap-4 md:auto-rows-[clamp(150px,16vw,250px)] md:grid-flow-dense md:grid-cols-12 md:gap-5'>
                                        {screens.map((src, i) => (
                                            <li
                                                key={src}
                                                className={cn(
                                                    'zoom-on-hover relative aspect-[16/10] overflow-hidden rounded-[20px] bg-soft shadow-[0_18px_40px_-24px_rgba(20,20,20,0.45)] ring-1 ring-black/5 md:aspect-auto max-[992px]:rounded-[14px]',
                                                    collageTile(i, screens.length),
                                                )}
                                            >
                                                <Image
                                                    src={src}
                                                    alt={`${project.title} screen ${i + 2}`}
                                                    fill
                                                    quality={90}
                                                    sizes='(max-width: 767px) 100vw, 800px'
                                                    className='zoom-img object-cover object-top'
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </div>

                        <nav
                            aria-label='More projects'
                            className='mt-[50px] grid grid-cols-2 gap-4 border-t border-dashed border-line pt-10 max-[992px]:mt-8 max-[768px]:grid-cols-1'
                        >
                            <Link
                                href={`/projects/${projectSlug(prev)}`}
                                className='group rounded-[20px] bg-soft p-6 transition-colors hover:bg-ink hover:text-white focus-visible:bg-ink focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral'
                            >
                                <span className='mb-2 flex items-center gap-2 text-[16px] text-gray group-hover:text-white/70 group-focus-visible:text-white/70'>
                                    <ArrowLeft className='size-4' aria-hidden /> Previous project
                                </span>
                                <span className='text-[24px] font-bold'>{prev.title}</span>
                            </Link>
                            <Link
                                href={`/projects/${projectSlug(next)}`}
                                className='group rounded-[20px] bg-soft p-6 text-right transition-colors hover:bg-ink hover:text-white focus-visible:bg-ink focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral max-[768px]:text-left'
                            >
                                <span className='mb-2 flex items-center justify-end gap-2 text-[16px] text-gray group-hover:text-white/70 group-focus-visible:text-white/70 max-[768px]:justify-start'>
                                    Next project <ArrowRight className='size-4' aria-hidden />
                                </span>
                                <span className='text-[24px] font-bold'>{next.title}</span>
                            </Link>
                        </nav>
                    </div>
                </div>
            </section>

            <Cta />
        </CreamPage>
    );
}
