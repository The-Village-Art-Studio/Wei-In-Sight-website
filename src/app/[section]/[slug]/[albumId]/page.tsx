import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NAV_SECTIONS } from '@/lib/constants';
import { getAlbumContent } from '@/lib/content.server';
import AlbumPageClient from '@/components/editorial/AlbumPageClient';
import JsonLd from '@/components/shared/JsonLd';
import {
  buildAlbumJsonLd,
  isValidImageUrl,
  SITE_URL,
  toAbsoluteUrl,
} from '@/lib/seo';

export const revalidate = 300;

type Props = {
  params: Promise<{ section: string; slug: string; albumId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section: sectionId, slug, albumId } = await params;
  const section = NAV_SECTIONS.find((s) => s.id === sectionId);
  if (!section) return {};

  const { content, album } = await getAlbumContent(sectionId, slug, albumId);
  if (!content || !album) return {};

  const canonicalSegment = album.slug || album.id;
  const canonicalPath = `/${sectionId}/${slug}/${canonicalSegment}`;
  const url = `${SITE_URL}${canonicalPath}`;
  const title = `${album.title} — ${content.title}`;
  const description =
    album.description ||
    `Explore ${album.title} (${album.items.length} works) in ${content.title} by Toronto multidisciplinary artist Jacky Ho (Wei In Sight).`;

  const leadImage = album.items.find((i) => isValidImageUrl(i.url))?.url;
  const ogImage = leadImage ? toAbsoluteUrl(leadImage) : `${SITE_URL}/opengraph-image`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      url,
      title: `${title} | WEI IN SIGHT`,
      description,
      type: 'article',
      images: [
        {
          url: ogImage,
          alt: `${album.title} — Jacky Ho (Wei In Sight)`,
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

export default async function AlbumGalleryPage({ params }: Props) {
  const { section: sectionId, slug, albumId } = await params;
  const section = NAV_SECTIONS.find((s) => s.id === sectionId);

  if (!section) {
    notFound();
  }

  const { content, album } = await getAlbumContent(sectionId, slug, albumId);

  if (!content || !album) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildAlbumJsonLd(section, slug, content, album)} />
      <AlbumPageClient
        section={section}
        slug={slug}
        content={content}
        album={album}
      />
    </>
  );
}
