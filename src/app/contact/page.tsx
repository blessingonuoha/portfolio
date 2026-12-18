import type { Metadata } from 'next';
import { PageBanner } from '@/components/site/page-banner';
import { Cta } from '@/components/site/cta';
import { ContactForm } from '@/components/contact/contact-form';
import { ContactDetails } from '@/components/contact/contact-details';
import { ElasticEdge } from '@/components/site/elastic-edge';
import { CreamPage } from '@/components/site/cream-page';

export const metadata: Metadata = {
    title: 'Contact',
    description: 'Get in touch with Blessing Onuoha to discuss a frontend or web3 project, book a call, or download the resume.',
};

export default function ContactPage() {
    return (
        <CreamPage>
            <PageBanner
                title='Contact Me'
                description='Have a project, a role or a question? Send a message or book a call and I will get back to you.'
            />
            <section className='section contact-us relative bg-ink'>
                <ElasticEdge color='#141414' behindColor='#fbf1ea' />
                <div className='container-r'>
                    <div className='flex items-stretch justify-between gap-[50px] max-[992px]:flex-col max-[992px]:gap-10 max-[480px]:gap-[30px]'>
                        <ContactForm />
                        <ContactDetails />
                    </div>
                </div>
            </section>
            <Cta />
        </CreamPage>
    );
}
