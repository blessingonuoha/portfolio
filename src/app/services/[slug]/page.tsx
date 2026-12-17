import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageBanner } from '@/components/site/page-banner';
import { Cta } from '@/components/site/cta';
import { ServiceDetail } from '@/components/services/service-detail';
import { SERVICES, getService } from '@/lib/content';
import { CreamPage } from '@/components/site/cream-page';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) return {};
    return { title: service.name, description: service.short };
}

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) notFound();

    return (
        <CreamPage>
            <PageBanner title={service.name} description={service.short} />
            <ServiceDetail service={service} />
            <Cta />
        </CreamPage>
    );
}
