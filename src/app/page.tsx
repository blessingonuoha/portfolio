import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Briefcase, ClipboardList, Code2, Layers, Rocket, ShieldCheck, TrendingUp } from 'lucide-react';
import { Cta } from '@/components/site/cta';
import { ElasticEdge } from '@/components/site/elastic-edge';
import Image from 'next/image';
import { RevealFrame } from '@/components/site/reveal-frame';
import { SiteButton } from '@/components/site/site-button';
import { Ticker } from '@/components/site/ticker';
import { ImpactTicker } from '@/components/home/impact-ticker';
import { HeroRadial, type HeroCard } from '@/components/home/hero-radial';
import { ShaderBackground } from '@/components/home/shader-background';
import { StatCard } from '@/components/home/stat-card';

import { HeroWord } from '@/components/home/hero-word';
import { PortfolioCard } from '@/components/home/portfolio-card';
import { PortfolioStrip } from '@/components/home/portfolio-strip';
import { SectionTitle } from '@/components/home/section-title';
import { ServicesList } from '@/components/home/services-list';
import { ProcessStack } from '@/components/home/process-stack';
import { SkillsRoadmap } from '@/components/roadmap/skills-roadmap';
import { PROCESS_STEPS, PROJECTS, SITE, projectSlug, STATS, TOOLS_TICKER } from '@/lib/content';

// Silk in the brand's coral: shadow → peach highlight → coral mid → deep ember. Order matters (see SILK_BLACK).
const HERO_SILK = ['#141414', '#ffb59c', '#ff7a52', '#3b1a10'];

export const metadata: Metadata = {
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.tagline,
};

const HERO_WORDS = ['fast', 'accessible', 'secure', 'scalable'];
const STEP_ICONS = [ClipboardList, Code2, Rocket];
const STAT_ICONS = [Briefcase, Layers, TrendingUp, ShieldCheck];

export default function HomePage() {
    const featured = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)].slice(0, 4);

    const heroCards: HeroCard[] = PROJECTS.filter((p) => p.images?.length)
        .slice(0, 18)
        .map((p) => ({ title: p.title, category: p.category, href: `/projects/${projectSlug(p)}`, src: p.images![0] }));

    return (
        <div className='flex flex-1 flex-col bg-white'>
            {/* One dark panel — hero + about — sharing a single Silk shader (21st.dev). The ink scrim keeps white copy readable over the lighter silk highlights. */}
            <div className='relative isolate overflow-hidden bg-ink text-white'>
                <ShaderBackground className='absolute inset-0 -z-20' palette={HERO_SILK} />
                <span aria-hidden className='pointer-events-none absolute inset-0 -z-10 bg-ink/45' />
                {/* Fade into the solid-ink Services section below */}
                <span aria-hidden className='pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent' />

                {/* 1 · Banner */}
                <section className='relative pt-[150px] max-lg:pt-[120px] max-md:pt-[100px]'>
                    <div className='container-r'>
                        <div className='mx-auto flex w-full max-w-[860px] flex-col items-center text-center'>
                            <h1 className='banner-title hero-rise !mb-5 max-md:!mb-[10px]' style={{ '--d': '100ms' } as React.CSSProperties}>
                                <span className='sr-only'>Building fast, accessible, secure and scalable products for the web.</span>
                                <span aria-hidden>
                                    Building <HeroWord words={HERO_WORDS} /> products for the web.
                                </span>
                            </h1>
                            <p
                                className='hero-rise mb-9 w-full max-w-[560px] text-[18px] leading-[150%] font-medium text-white/90 max-md:mb-7 max-[480px]:max-w-[315px]'
                                style={{ '--d': '220ms' } as React.CSSProperties}
                            >
                                I am {SITE.name}. I design systems and ship interfaces in React, Next.js and TypeScript — from wallet-connected apps to fintech
                                dashboards.
                            </p>
                            <div className='hero-rise flex items-center justify-center gap-6 max-md:gap-4' style={{ '--d': '340ms' } as React.CSSProperties}>
                                <SiteButton href='/contact' variant='white' arrow>
                                    Hire Me
                                </SiteButton>
                                <Link href='/projects' className='group/play flex items-center gap-[10px] max-md:gap-2'>
                                    <span className='flex size-11 items-center justify-center rounded-full border border-white/70 transition-colors duration-300 group-hover/play:bg-white group-hover/play:text-ink max-md:size-10 max-[480px]:size-9'>
                                        <ArrowUpRight className='size-[14px] max-[480px]:size-3' aria-hidden />
                                    </span>
                                    <span>See My Work</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <HeroRadial cards={heroCards}>
                        <SectionTitle
 white
 className='!mb-0 [&_h2]:!block [&_h2]:!leading-[130%] [&_h2]:text-balance [&_h2]:![font-size:clamp(22px,calc(var(--w)*0.14),48px)]'
                            subtitle='Who I Am'
                            title='Engineer for products that need to be fast, safe and clear.'
                            description='I am a product engineer working remotely. I have shipped products across fintech, proptech, SaaS, edtech and Web3 audio — and I care about performance, accessibility and clean handoffs.'
                        />
                    </HeroRadial>
                </section>

                {/* 3 · About */}
                <section className='section relative pt-8' id='about'>
                    <div className='container-r relative'>
                        <div className='flex items-center justify-between gap-14 lg:px-6 max-lg:flex-col max-lg:gap-10 max-md:gap-[30px]'>
                            {/* Wrapper sits outside the masked portrait so the hover sheets aren't clipped by it */}
                            <RevealFrame variant='wipe' className='group/blob hero-sheets hero-sheets-blob hero-sheets-static relative isolate w-full min-w-0 max-w-[584px] lg:flex-1 lg:basis-0 max-lg:mx-auto'>
                                <span aria-hidden className='hero-sheet hero-sheet-1' />
                                <span aria-hidden className='hero-sheet hero-sheet-2' />
                                <div className='blob-portrait relative aspect-[584/780] w-full'>
                                    <Image
                                        src='/gallery/my-linkedin-profile.jpg'
                                        alt={`Portrait of ${SITE.name}`}
                                        width={1024}
                                        height={1280}
                                        sizes='(max-width: 991px) 100vw, 584px'
                                        quality={90}
                                        className='h-full w-full object-cover object-top'
                                    />
                                </div>
                            </RevealFrame>
                            <div className='flex w-full min-w-0 max-w-[630px] flex-col gap-[50px] lg:flex-1 lg:basis-0 max-lg:max-w-full max-md:gap-10 max-[480px]:gap-[30px]'>
                                <div className='grid grid-cols-2 gap-[30px] max-lg:gap-4 max-md:gap-[10px] max-[480px]:gap-[6px]'>
                                    {STATS.map((s, i) => {
                                        const Icon = STAT_ICONS[i] ?? Briefcase;
                                        return <StatCard key={s.label} value={s.value} label={s.label} icon={<Icon className='size-5' aria-hidden />} />;
                                    })}
                                </div>
                                <div className='flex items-center gap-6'>
                                    <SiteButton href='/about' variant='white' arrow>
                                        More About Me
                                    </SiteButton>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* 4 · Services */}
            <section className='section bg-ink'>
                <div className='container-r'>
                    <SectionTitle
                        white
                        subtitle='What I Do'
                        title='Services I offer'
                        description='Four ways I can plug into your team or ship a product on my own.'
                    />
                    <ServicesList />
                </div>
            </section>

            {/* 4b · Core-skills roadmap — pinned, scroll-drawn road */}
            <SkillsRoadmap />

            {/* 5 · Portfolio — sticky section, strip scrolls horizontally (>991px) */}
            <section className='section relative'>
                {/* White pulled up into the cream roadmap above, elastically */}
                <ElasticEdge color='#ffffff' behindColor='#fbf1ea' />
                <PortfolioStrip header={<SectionTitle subtitle='Portfolio' title='Explore my real work' className='!mb-8 max-lg:!mb-10' />}>
                    {featured.map((p, i) => (
                        <PortfolioCard
                            key={p.title}
                            project={p}
                            index={i}
                            className='min-[992px]:motion-safe:mr-6 min-[992px]:motion-safe:w-[clamp(560px,calc((100vh_-_400px)/0.6),900px)] min-[992px]:motion-safe:shrink-0'
                            mediaClassName='min-[992px]:motion-safe:aspect-[900/540]'
                        />
                    ))}
                </PortfolioStrip>
                <div className='container-r mt-12 flex justify-center max-lg:mt-10'>
                    <SiteButton href='/projects' arrow>
                        All Projects
                    </SiteButton>
                </div>
            </section>

            {/* 6 · Working process */}
            <section className='section pt-0'>
                <div className='container-r'>
                    <div className='flex items-start justify-between gap-10 max-lg:flex-col'>
                        <div className='w-full max-w-[405px] lg:sticky lg:top-[120px] max-lg:mx-auto max-lg:max-w-[450px] max-lg:text-center max-[480px]:max-w-[280px]'>
                            <SectionTitle
                                align='left'
                                className='!mb-12 max-lg:!mb-5'
                                subtitle='Working Process'
                                title='How a project runs'
                                description='A simple, transparent process from first call to launch.'
                            />
                            <SiteButton href='/contact' arrow>
                                Start Project
                            </SiteButton>
                        </div>
                        <ProcessStack>
                            {PROCESS_STEPS.map((step, i) => {
                                const Icon = STEP_ICONS[i] ?? Code2;
                                return (
                                    <div
                                        key={step.n}
                                        className='relative rounded-[20px] border border-[#1717171a] bg-white py-5 pr-5 pl-8 pb-8 max-md:rounded-xl max-md:p-5 max-[480px]:px-[10px] max-[480px]:py-4'
                                    >
                                        <div className='mb-7 flex items-center justify-between max-md:mb-5 max-[480px]:mb-3'>
                                            <span className='flex size-[60px] items-center justify-center rounded-full bg-soft max-md:size-10 max-[480px]:size-9'>
                                                <Icon className='size-6 max-md:size-5' aria-hidden />
                                            </span>
                                            <span className='text-[48px] leading-[150%] font-bold tracking-[-0.96px] text-[#14141433] max-md:text-[24px] max-md:tracking-[-0.2px]'>
                                                {step.n}
                                            </span>
                                        </div>
                                        <h3 className='mb-2 text-[24px] max-[480px]:tracking-[-0.2px]'>{step.title}</h3>
                                        <p className='text-gray max-[480px]:text-[13px]'>{step.body}</p>
                                    </div>
                                );
                            })}
                        </ProcessStack>
                    </div>
                </div>
            </section>

            {/* 7 · Tools ticker */}
            <section className='bg-ink py-[60px] max-md:py-10' aria-label='Disciplines'>
                <Ticker duration={30}>
                    {TOOLS_TICKER.map((tool) => (
                        <div key={tool} className='mr-5 flex items-center max-md:mr-4 max-[480px]:mr-[10px]'>
                            <span className='mr-5 rounded-[100px] border border-[#f6f6f633] px-7 py-[14px] text-[24px] leading-[150%] font-bold whitespace-nowrap text-white max-md:mr-4 max-md:px-4 max-md:py-2 max-md:text-[18px] max-[480px]:mr-[10px] max-[480px]:px-3 max-[480px]:py-[10px] max-[480px]:text-[15px] max-[480px]:leading-none'>
                                {tool}
                            </span>
                            <span aria-hidden className='mx-5 text-[24px] leading-none text-white max-md:mx-4 max-[480px]:mx-[10px] max-[480px]:text-[18px]'>
                                ✶
                            </span>
                        </div>
                    ))}
                </Ticker>
            </section>

            {/* 8 · Impact (template testimonial slot) */}
            <section className='section overflow-hidden'>
                <div className='container-r'>
                    <SectionTitle subtitle='Impact' title='Results from real projects' description='Outcomes from my resume, in plain numbers.' />
                </div>
                <ImpactTicker />
            </section>

            {/* 9 · CTA */}
            <Cta />
        </div>
    );
}
