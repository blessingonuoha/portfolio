import type { Metadata } from 'next';
import { PortfolioCard } from '@/components/home/portfolio-card';
import { PortfolioRail } from '@/components/projects/portfolio-rail';
import { ProjectBanner } from '@/components/projects/project-banner';
import { Cta } from '@/components/site/cta';
import { SiteButton } from '@/components/site/site-button';
import { PROJECTS, SITE } from '@/lib/content';
import { CreamPage } from '@/components/site/cream-page';

export const metadata: Metadata = {
    title: 'Projects',
    description: 'Selected frontend and web3 projects by Blessing Onuoha — fintech, audio, recruitment and more.',
    alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
    return (
        <CreamPage>
            <ProjectBanner
                title='My Projects'
                description='Real products I have designed, built and shipped across web and web3 — fintech, audio, recruitment and more.'
                paddingBottomNone
            >
                <div className='mt-3 flex flex-wrap items-center gap-6 pt-6 max-[480px]:gap-3'>
                    <SiteButton href='/contact' variant='dark'>
                        Start Project
                    </SiteButton>
                    <SiteButton href={SITE.calendly} variant='coral'>
                        Book a Free Call
                    </SiteButton>
                </div>
            </ProjectBanner>
            <section className='section portfolio pb-0'>
                <PortfolioRail
                    header={
                        <div className='container-r mb-14 max-md:mb-8'>
                            <div className='text-center'>
                                <div className='mb-3 inline-flex items-center gap-2 border border-ink/10 px-[11px] py-[6px]'>
                                    <span aria-hidden className='size-[6px] rounded-full bg-coral' />
                                    <span className='section-subtitle'>Portfolio</span>
                                </div>
                                <h2 className='section-title block'>Explore My Real Work</h2>
                            </div>
                        </div>
                    }
                >
                    {PROJECTS.map((project, i) => (
                        <div
                            key={project.title}
                            className='min-[992px]:mr-6 min-[992px]:w-[clamp(520px,calc((100vh-400px)*1.3333),900px)] min-[992px]:flex-none'
                        >
                            <PortfolioCard project={project} index={i} />
                        </div>
                    ))}
                </PortfolioRail>
            </section>
            <Cta />
        </CreamPage>
    );
}
