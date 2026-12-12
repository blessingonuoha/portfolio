import type { Metadata } from 'next';
import { AboutBanner } from '@/components/about/about-banner';
import { ExperienceTimeline } from '@/components/about/experience-timeline';
import { Mentorship } from '@/components/about/mentorship';
import { MeetEngineer } from '@/components/about/meet-engineer';
import { WhyChooseMe } from '@/components/about/why-choose-me';
import { PartnersTicker } from '@/components/home/partners-ticker';
import { ServicesList } from '@/components/home/services-list';
import { Cta } from '@/components/site/cta';
import { SectionHeader } from '@/components/site/section-header';

export const metadata: Metadata = {
    title: 'About',
    description:
        'Blessing Onuoha is a Product Engineer with 4+ years building high-scale fintech, proptech, SaaS and Web3 applications with React, Next.js, TypeScript and Node.js.',
};

export default function AboutPage() {
    return (
        <>
            <AboutBanner />
            <WhyChooseMe />
            <section
                className='border-y border-dashed border-[#17171733] bg-soft/50 py-[60px] max-lg:py-[50px] max-md:py-[35px] max-[480px]:py-[30px]'
                aria-label='Products I have built'
            >
                <div className='container-r mb-10 max-md:mb-6'>
                    <div className='flex items-center gap-4'>
                        <span className='h-px w-full bg-[#17171733]' />
                        <span className='flex-none rounded-[100px] bg-soft px-5 py-[5px] text-[14px] font-medium max-[480px]:px-4'>
                            Products I’ve built
                        </span>
                        <span className='h-px w-full bg-[#17171733]' />
                    </div>
                </div>
                <PartnersTicker />
            </section>
            <section className='section bg-ink'>
                <div className='container-r'>
                    <SectionHeader
                        white
                        className='justify-center text-center [&_p]:mx-auto'
                        subtitle='What I Do'
                        title='Services I offer'
                        description='Four ways I can plug into your team or ship a product on my own.'
                    />
                    <ServicesList />
                </div>
            </section>
            <ExperienceTimeline />
            <Mentorship />
            <MeetEngineer />
            <Cta />
        </>
    );
}
