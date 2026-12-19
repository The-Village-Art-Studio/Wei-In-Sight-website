import type { MetadataRoute } from 'next';
import { NAV_SECTIONS } from '@/lib/constants';
import { getFullCatalog } from '@/lib/content.server';
import { SITE_URL, toAbsoluteUrl } from '@/lib/seo';

export const revalidate = 3600;

const FALLBACK_LASTMOD = new Date('2026-05-30T00:00:00.000Z');

function toDate(iso?: string | null, fallback: Date = FALLBACK_LASTMOD): Date {
  if (!iso) return fallback;
  const parsed = new Date(iso);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await getFullCatalog();
  const siteLastMod = toDate(catalog.latestUpdatedAt, FALLBACK_LASTMOD);
  const pageLookup = new Map(
    catalog.pages.map((p) => [`${p.sectionKey}/${p.slug}`, p])
  );

  const entries: MetadataRoute.Sitemap = [];

  /* ── Homepage ── */
  entries.push({
    url: SITE_URL,
    lastModified: siteLastMod,
    changeFrequency: 'weekly',
    priority: 1.0,
    images: [`${SITE_URL}/opengraph-image`],
  });

  /* ── Sections, sub-pages, and dynamic albums ── */
  for (const section of NAV_SECTIONS) {
    // Compute latest updatedAt across subpages in this section
    let sectionLastMod = siteLastMod;
    const sectionDates = section.submenus
      .map((sub) => {
        const slug = sub.href.split('/').pop() || sub.id;
        return pageLookup.get(`${section.id}/${slug}`)?.updatedAt;
      })
      .filter(Boolean) as string[];
    if (sectionDates.length > 0) {
      const maxMs = Math.max(...sectionDates.map((d) => Date.parse(d)).filter((n) => !Number.isNaN(n)));
      if (Number.isFinite(maxMs)) sectionLastMod = new Date(maxMs);
    }

    entries.push({
      url: `${SITE_URL}${section.href}`,
      lastModified: sectionLastMod,
      changeFrequency: 'monthly',
      priority: 0.85,
    });

    for (const sub of section.submenus) {
      const slug = sub.href.split('/').pop() || sub.id;
      const record = pageLookup.get(`${section.id}/${slug}`);
      const subLastMod = toDate(record?.updatedAt, siteLastMod);
      const subImages = (record?.images || []).slice(0, 20).map(toAbsoluteUrl);

      const priority = ['about', 'buy-art', 'commissions', 'exhibitions-features', 'paintings'].includes(slug)
        ? 0.8
        : 0.7;

      entries.push({
        url: `${SITE_URL}${sub.href}`,
        lastModified: subLastMod,
        changeFrequency: 'weekly',
        priority,
        ...(subImages.length > 0 ? { images: subImages } : {}),
      });

      // Dynamic album routes
      for (const album of record?.albums || []) {
        const albumSegment = album.slug || album.id;
        const albumImages = album.images.slice(0, 50).map(toAbsoluteUrl);
        entries.push({
          url: `${SITE_URL}${sub.href}/${albumSegment}`,
          lastModified: toDate(album.updatedAt, subLastMod),
          changeFrequency: 'monthly',
          priority: 0.65,
          ...(albumImages.length > 0 ? { images: albumImages } : {}),
        });
      }
    }
  }

  return entries;
}
