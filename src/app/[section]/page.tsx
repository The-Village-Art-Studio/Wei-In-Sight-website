import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NAV_SECTIONS } from '@/lib/constants';
import SectionPageClient from '@/components/editorial/SectionPageClient';
import JsonLd from '@/components/shared/JsonLd';
import { buildSectionJsonLd, SECTION_SEO, SITE_URL } from '@/lib/seo';

type Props = {
  params: Promise<{ section: string }>;
};

export function generateStaticParams() {
  return NAV_SECTIONS.map((section) => ({ section: section.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section: sectionId } = await params;
  const section = NAV_SECTIONS.find((s) => s.id === sectionId);
  if (!section) return {};

  const override = SECTION_SEO[section.id];
  const title = override?.title || `${section.label} — ${section.poeticLabel}`;
  const description = override?.description || section.description;
  const url = `${SITE_URL}${section.href}`;

  return {
    title,
    description,
    keywords: override?.keywords,
    alternates: {
      canonical: section.href,
    },
    openGraph: {
      url,
      title: `${title} | WEI IN SIGHT`,
      description,
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${title} | WEI IN SIGHT`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | WEI IN SIGHT`,
      description,
      images: [`${SITE_URL}/twitter-image`],
    },
  };
}

export default async function SectionPage({ params }: Props) {
  const { section: sectionId } = await params;
  const section = NAV_SECTIONS.find((s) => s.id === sectionId);

  if (!section) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildSectionJsonLd(section)} />
      <SectionPageClient section={section} />
    </>
  );
}
