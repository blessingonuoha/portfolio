import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Briefcase, ClipboardList, Code2, Layers, Rocket, ShieldCheck, TrendingUp } from 'lucide-react';
import { Cta } from '@/components/site/cta';
import { Counter } from '@/components/site/counter';
import { Pinwheel } from '@/components/site/pinwheel';
import { RevealImage } from '@/components/site/reveal-image';
import { SiteButton } from '@/components/site/site-button';
import { Ticker } from '@/components/site/ticker';
import { ImpactTicker } from '@/components/home/impact-ticker';
import { HeroShowcase, type HeroSlide } from '@/components/home/hero-showcase';
import { HeroWord } from '@/components/home/hero-word';
import { PartnersTicker } from '@/components/home/partners-ticker';
import { PortfolioCard } from '@/components/home/portfolio-card';
import { PortfolioStrip } from '@/components/home/portfolio-strip';
import { SectionTitle } from '@/components/home/section-title';
import { ServicesList } from '@/components/home/services-list';
import { ProcessStack } from '@/components/home/process-stack';
import { SkillsRoadmap } from '@/components/roadmap/skills-roadmap';
import { PROCESS_STEPS, PROJECTS, SITE, projectSlug, STATS, TOOLS_TICKER } from '@/lib/content';

export const metadata: Metadata = {
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.tagline,
};

const HERO_WORDS = ['fast', 'accessible', 'secure', 'scalable'];
const STEP_ICONS = [ClipboardList, Code2, Rocket];
const STAT_ICONS = [Briefcase, Layers, TrendingUp, ShieldCheck];

export default function HomePage() {
    const featured = [...PROJECTS.filter((p) => p.featured), ...PROJECTS.filter((p) => !p.featured)].slice(0, 4);

    const heroSlides: HeroSlide[] = PROJECTS.filter((p) => p.images?.length)
        .slice(0, 5)
        .map((p) => ({ title: p.title, category: p.category, href: `/projects/${projectSlug(p)}`, src: p.images![0] }));

    return (
        <>
            {/* 1 · Banner */}
            <section className='overflow-x-clip pt-[150px] pb-[60px] max-lg:pt-[120px] max-md:pt-[100px] max-md:pb-10'>
                <div className='container-r'>
                    <div className='flex items-center justify-between gap-[10px] max-lg:flex-col max-lg:gap-10 max-[480px]:gap-[35px]'>
                        <div className='w-full max-w-[600px] max-lg:max-w-[700px] max-lg:text-center max-md:max-w-[450px]'>
                            <div className='hero-rise mb-[14px] inline-block bg-soft px-[11px] py-[3px]'>
                                <span className='text-[16px] leading-[150%] font-medium'>{SITE.role}</span>
                            </div>
                            <div className='mb-[45px] max-lg:mb-6 max-md:mb-5'>
                                <h1 className='banner-title hero-rise max-lg:!mb-4 max-md:!mb-[10px]' style={{ '--d': '100ms' } as React.CSSProperties}>
                                    <span className='sr-only'>Building fast, accessible, secure and scalable products for the web.</span>
                                    <span aria-hidden>
                                        Building <HeroWord words={HERO_WORDS} /> products for the web.
                                    </span>
                                </h1>
                                <p
                                    className='hero-rise w-full max-w-[525px] text-[18px] leading-[150%] font-medium text-gray max-lg:mx-auto max-lg:max-w-full max-[480px]:max-w-[315px]'
                                    style={{ '--d': '220ms' } as React.CSSProperties}
                                >
                                    I’m {SITE.name}. I design systems and ship interfaces in React, Next.js and TypeScript — from wallet-connected apps to
                                    fintech dashboards.
                                </p>
                            </div>
                            <div
                                className='hero-rise flex items-center gap-6 max-lg:justify-center max-md:gap-4'
                                style={{ '--d': '340ms' } as React.CSSProperties}
                            >
                                <SiteButton href='/contact' arrow>
                                    Hire Me
                                </SiteButton>
                                <Link href='/projects' className='group/play flex items-center gap-[10px] max-md:gap-2'>
                                    <span className='flex size-11 items-center justify-center rounded-full border border-ink transition-colors duration-300 group-hover/play:bg-ink group-hover/play:text-white max-md:size-10 max-[480px]:size-9'>
                                        <ArrowUpRight className='size-[14px] max-[480px]:size-3' aria-hidden />
                                    </span>
                                    <span>See My Work</span>
                                </Link>
                            </div>
                        </div>
                        <HeroShowcase slides={heroSlides} />
                    </div>
                </div>
            </section>

            {/* 2 · Trusted partners */}
            <section
                className='border-y border-dashed border-[#17171733] bg-soft/50 py-[60px] max-lg:py-[50px] max-md:py-[35px] max-[480px]:py-[30px]'
                aria-label='Products I have built'
            >
                <div className='container-r mb-10 max-md:mb-6'>
                    <div className='flex items-center gap-4'>
                        <span className='h-px w-full bg-[#17171733]' />
                        <span className='flex-none rounded-[100px] bg-soft px-5 py-[5px] text-[14px] font-medium max-[480px]:px-4'>Products I’ve built</span>
                        <span className='h-px w-full bg-[#17171733]' />
                    </div>
                </div>
                <PartnersTicker />
            </section>

            {/* 3 · About */}
            <section className='section relative overflow-hidden' id='about'>
                {/* Half-wheel peeking out from under the partners band: the section's overflow clips the top half. */}
                <div className='pointer-events-none absolute top-0 -right-5 size-[320px] -translate-y-1/2 max-md:-right-[70px] max-md:size-[200px]' aria-hidden>
                    <Pinwheel className='pinwheel-spin pinwheel-spin-rev size-full' color='var(--ink)' />
                </div>
                <div className='container-r relative'>
                    <div
                        className='pointer-events-none absolute -z-10 -top-4 -left-[98px] size-[320px] max-lg:-left-16 max-lg:size-[240px] max-md:-top-6 max-md:-left-12 max-md:size-[130px]'
                        aria-hidden
                    >
                        <Pinwheel className='pinwheel-spin size-full' />
                    </div>
                    <SectionTitle
                        subtitle='Who I Am'
                        title='Engineer for products that need to be fast, safe and clear.'
                        description='I’m a product engineer working remotely. I’ve shipped products across fintech, proptech, SaaS, edtech and Web3 audio — and I care about performance, accessibility and clean handoffs.'
                    />
                    <div className='flex items-center justify-between gap-[10px] max-lg:flex-col max-lg:gap-10 max-md:gap-[30px]'>
                        <div className='notch-portrait relative aspect-[584/730] w-full max-w-[584px] max-lg:mx-auto'>
                            <RevealImage
                                src='/gallery/my-linkedin-profile.jpg'
                                alt={`Portrait of ${SITE.name}`}
                                width={1024}
                                height={1280}
                                sizes='(max-width: 991px) 100vw, 584px'
                                className='h-full [&_img]:!h-full [&_img]:object-cover [&_img]:object-top'
                            />
                        </div>
                        <div className='flex w-full max-w-[630px] flex-col gap-[50px] max-lg:max-w-full max-md:gap-10 max-[480px]:gap-[30px]'>
                            <div className='grid grid-cols-2 gap-[30px] max-lg:gap-4 max-md:gap-[10px] max-[480px]:gap-[6px]'>
                                {STATS.map((s, i) => {
                                    const Icon = STAT_ICONS[i] ?? Briefcase;
                                    return (
                                        <div
                                            key={s.label}
                                            className='flex items-start gap-5 rounded-[14px] bg-soft p-5 max-lg:gap-4 max-md:flex-col max-md:rounded-[10px] max-md:p-4 max-[480px]:p-[10px]'
                                        >
                                            <span className='flex size-[50px] flex-none items-center justify-center rounded-full bg-white max-md:size-10'>
                                                <Icon className='size-5' aria-hidden />
                                            </span>
                                            <div className='w-full max-w-[192px] max-md:max-w-full'>
                                                <div className='mb-[10px] border-b border-dashed border-[#1717171a] pb-[15px] max-md:pb-[10px]'>
                                                    <Counter
                                                        value={s.value}
                                                        className='relative z-[1] text-[40px] leading-none font-bold tracking-[-0.8px] max-lg:text-[36px] max-lg:tracking-[-0.2px] max-[480px]:text-[28px]'
                                                    />
                                                </div>
                                                <p className='max-w-[160px] text-[16px] text-gray max-[480px]:max-w-[140px] max-[480px]:text-[14px] max-[480px]:leading-[140%]'>
                                                    {s.label}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className='flex items-center gap-6'>
                                <SiteButton href='/about' arrow>
                                    More About Me
                                </SiteButton>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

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
            <section className='section'>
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
        </>
    );
}
