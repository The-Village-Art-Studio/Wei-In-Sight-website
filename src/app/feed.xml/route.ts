import { getFullCatalog } from '@/lib/content.server';
import { ARTIST, SITE_URL, SUBPAGE_SEO, toAbsoluteUrl } from '@/lib/seo';

export const revalidate = 3600;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const catalog = await getFullCatalog();
  const buildDate = catalog.latestUpdatedAt
    ? new Date(catalog.latestUpdatedAt).toUTCString()
    : new Date('2026-05-30T00:00:00.000Z').toUTCString();

  const items: {
    title: string;
    link: string;
    guid: string;
    description: string;
    pubDate: string;
    category: string;
  }[] = [];

  for (const page of catalog.pages) {
    const key = `${page.sectionKey}/${page.slug}`;
    const seo = SUBPAGE_SEO[key];
    const pageUrl = `${SITE_URL}/${key}`;
    const pubDate = page.updatedAt
      ? new Date(page.updatedAt).toUTCString()
      : buildDate;

    items.push({
      title: `${page.title} — ${ARTIST.brand}`,
      link: pageUrl,
      guid: pageUrl,
      description: seo?.description || page.subtitle || `${page.title} by ${ARTIST.name}.`,
      pubDate,
      category: page.sectionKey,
    });

    for (const album of page.albums) {
      const albumUrl = `${pageUrl}/${album.slug || album.id}`;
      items.push({
        title: `${album.title} (${page.title}) — ${ARTIST.name}`,
        link: albumUrl,
        guid: albumUrl,
        description:
          album.description ||
          `Curated collection of ${album.items.length} works in ${page.title} by ${ARTIST.name}.`,
        pubDate: album.updatedAt ? new Date(album.updatedAt).toUTCString() : pubDate,
        category: page.sectionKey,
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${ARTIST.brand} — ${ARTIST.name}`)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>${escapeXml(ARTIST.shortBio)}</description>
    <language>en-us</language>
    <lastBuildDate>${escapeXml(buildDate)}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE_URL}/feed.xml`)}" rel="self" type="application/rss+xml" />
    <image>
      <url>${escapeXml(toAbsoluteUrl('/opengraph-image'))}</url>
      <title>${escapeXml(`${ARTIST.brand} — ${ARTIST.name}`)}</title>
      <link>${escapeXml(SITE_URL)}</link>
    </image>
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.guid)}</guid>
      <description>${escapeXml(item.description)}</description>
      <category>${escapeXml(item.category)}</category>
      <pubDate>${escapeXml(item.pubDate)}</pubDate>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
