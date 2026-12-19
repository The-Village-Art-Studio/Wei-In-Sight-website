import { NextResponse } from 'next/server';
import { getFullCatalog } from '@/lib/content.server';
import { ARTIST, getSameAsUrls, SITE_URL, SUBPAGE_SEO, toAbsoluteUrl } from '@/lib/seo';

export const revalidate = 3600;

export async function GET() {
  const catalog = await getFullCatalog();

  const payload = {
    schema: 'https://weiinsight.com/catalog.json',
    updatedAt: catalog.latestUpdatedAt,
    artist: {
      name: ARTIST.name,
      brand: ARTIST.brand,
      alternateNames: ARTIST.alternateNames,
      jobTitle: ARTIST.jobTitle,
      location: ARTIST.locationLabel,
      website: SITE_URL,
      summary: ARTIST.shortBio,
      biography: catalog.aboutBio,
      disciplines: ARTIST.knowsAbout,
      profiles: getSameAsUrls(catalog.settings),
    },
    discovery: {
      sitemap: `${SITE_URL}/sitemap.xml`,
      llmsTxt: `${SITE_URL}/llms.txt`,
      llmsFullTxt: `${SITE_URL}/llms-full.txt`,
      rssFeed: `${SITE_URL}/feed.xml`,
    },
    exhibitions: catalog.exhibitions,
    acquisitionChannels: catalog.buyArtChannels,
    commissions: {
      url: `${SITE_URL}/pulse/commissions`,
      acceptedTypes: ['Painting', 'Mural', 'Installation', 'Fashion'],
      contactUrl: `${SITE_URL}/pulse/contact`,
    },
    collections: catalog.pages.map((page) => ({
      section: page.sectionKey,
      slug: page.slug,
      title: page.title,
      subtitle: page.subtitle || null,
      url: `${SITE_URL}/${page.sectionKey}/${page.slug}`,
      updatedAt: page.updatedAt || null,
      albums: page.albums.map((album) => ({
        id: album.id,
        slug: album.slug,
        title: album.title,
        description: album.description || null,
        url: `${SITE_URL}/${page.sectionKey}/${page.slug}/${album.slug}`,
        works: album.items.map((w) => ({
          title: w.title,
          year: w.year,
          medium: w.medium,
          size: w.size || null,
          description: w.description,
          image: toAbsoluteUrl(w.url),
        })),
      })),
      works: page.galleryItems.map((w) => ({
        title: w.title,
        year: w.year,
        medium: w.medium,
        size: w.size || null,
        description: w.description,
        image: toAbsoluteUrl(w.url),
      })),
    })),
    faqs: Object.entries(SUBPAGE_SEO)
      .filter(([, seo]) => seo.faqs && seo.faqs.length > 0)
      .map(([route, seo]) => ({
        route: `${SITE_URL}/${route}`,
        items: seo.faqs,
      })),
  };

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
