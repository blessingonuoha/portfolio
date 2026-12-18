import type { Metadata } from 'next';
import { ServicesBanner } from '@/components/services/services-banner';
import { CENTERED_HEADER } from '@/components/services/centered-header';
import { Cta } from '@/components/site/cta';
import { ServicesList } from '@/components/home/services-list';
import { ImpactTicker } from '@/components/home/impact-ticker';
import { ToolsGrid } from '@/components/services/tools-grid';
import { Benefits } from '@/components/services/benefits';
import { FaqSection } from '@/components/services/faq-section';
import { SectionHeader } from '@/components/site/section-header';
import { CreamPage } from '@/components/site/cream-page';
import { ElasticEdge } from '@/components/site/elastic-edge';

export const metadata: Metadata = {
    title: 'Services',
    description:
        'Frontend engineering, web3 development, fullstack products and interaction design — what I build and how we can work together.',
};

export default function ServicesPage() {
    return (
        <CreamPage>
            <ServicesBanner />
            <section className='section relative bg-ink max-[992px]:py-[100px] max-[768px]:py-20 max-[480px]:py-[60px]'>
                <ElasticEdge color='#141414' behindColor='#fbf1ea' />
                <div className='container-r'>
                    <SectionHeader
                        white
                        className={CENTERED_HEADER}
                        subtitle='What I Do'
                        title='Services I offer'
                        description='Four ways I can plug into your team or ship a product on my own.'
                    />
                    <ServicesList />
                </div>
            </section>
            <ToolsGrid />
            <Benefits />
            <FaqSection />
            <section className='section pb-0'>
                <div className='container-r'>
                    <SectionHeader
                        className={CENTERED_HEADER}
                        subtitle='Impact'
                        title='Results from real work'
                        description='Outcomes from shipped projects.'
                    />
                </div>
                <ImpactTicker dark />
            </section>
            <Cta />
        </CreamPage>
    );
}
