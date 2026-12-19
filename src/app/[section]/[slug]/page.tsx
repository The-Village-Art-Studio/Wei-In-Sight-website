import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NAV_SECTIONS } from '@/lib/constants';
import { getPageContent } from '@/lib/content.server';
import ContentPageClient from '@/components/editorial/ContentPageClient';
import JsonLd from '@/components/shared/JsonLd';
import {
  buildContentPageJsonLd,
  isValidImageUrl,
  SITE_URL,
  SUBPAGE_SEO,
  toAbsoluteUrl,
} from '@/lib/seo';

export const revalidate = 300;

type Props = {
  params: Promise<{ section: string; slug: string }>;
};

export function generateStaticParams() {
  const paths: { section: string; slug: string }[] = [];
  for (const section of NAV_SECTIONS) {
    for (const sub of section.submenus) {
      const slug = sub.href.split('/').pop();
      if (slug) {
        paths.push({ section: section.id, slug });
      }
    }
  }
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section: sectionId, slug } = await params;
  const section = NAV_SECTIONS.find((s) => s.id === sectionId);
  const activeSubmenu = section?.submenus.find((m) => m.href.endsWith(`/${slug}`));

  if (!section || !activeSubmenu) return {};

  const { content } = await getPageContent(sectionId, slug);
  const override = SUBPAGE_SEO[`${sectionId}/${slug}`];

  const title =
    override?.title ||
    (content?.title && content.title !== activeSubmenu.label
      ? `${activeSubmenu.label}: ${content.title}`
      : `${activeSubmenu.label} — ${section.poeticLabel}`);

  const description =
    override?.description ||
    content?.subtitle ||
    `${activeSubmenu.label} by Toronto multidisciplinary artist Jacky Ho (Wei In Sight). ${section.description}`;

  const canonicalPath = `/${sectionId}/${slug}`;
  const url = `${SITE_URL}${canonicalPath}`;

  const profilePhoto = content?.blocks?.find((b) => b.type === 'profile-photo')?.url;
  const pageImageCandidate = isValidImageUrl(content?.heroImage)
    ? content!.heroImage!
    : isValidImageUrl(profilePhoto)
      ? profilePhoto
      : null;

  const ogImage = pageImageCandidate
    ? toAbsoluteUrl(pageImageCandidate)
    : `${SITE_URL}/opengraph-image`;

  return {
    title,
    description,
    keywords: override?.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      url,
      title: `${title} | WEI IN SIGHT`,
      description,
      type: slug === 'about' ? 'profile' : 'website',
      images: [
        {
          url: ogImage,
          alt: `${content?.title || activeSubmenu.label} — Jacky Ho (Wei In Sight)`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | WEI IN SIGHT`,
      description,
      images: [ogImage],
    },
  };
}

export default async function ContentPage({ params }: Props) {
  const { section: sectionId, slug } = await params;
  const section = NAV_SECTIONS.find((s) => s.id === sectionId);
  const activeSubmenu = section?.submenus.find((m) => m.href.endsWith(`/${slug}`));

  if (!section || !activeSubmenu) {
    notFound();
  }

  const { content } = await getPageContent(sectionId, slug);
  const override = SUBPAGE_SEO[`${sectionId}/${slug}`];

  return (
    <>
      <JsonLd
        data={buildContentPageJsonLd(section, slug, activeSubmenu.label, content)}
      />
      <ContentPageClient
        section={section}
        slug={slug}
        activeSubmenu={activeSubmenu}
        content={content}
        faqs={override?.faqs}
      />
    </>
  );
}
