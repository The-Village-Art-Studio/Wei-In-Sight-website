import { NAV_SECTIONS } from '@/lib/constants';
import { getFullCatalog } from '@/lib/content.server';
import { ARTIST, getSameAsUrls, SITE_URL, SUBPAGE_SEO } from '@/lib/seo';

export const revalidate = 3600;

export async function GET() {
  const catalog = await getFullCatalog();
  const sameAs = getSameAsUrls(catalog.settings);
  const pageLookup = new Map(
    catalog.pages.map((p) => [`${p.sectionKey}/${p.slug}`, p])
  );

  const lines: string[] = [
    `# ${ARTIST.brand} — ${ARTIST.name}`,
    '',
    `> ${ARTIST.shortBio}`,
    '',
    `- **Artist:** ${ARTIST.name} (also known as ${ARTIST.alternateNames.join(', ')})`,
    `- **Location:** ${ARTIST.locationLabel}`,
    `- **Website:** ${SITE_URL}`,
    `- **Full Machine-Readable Dossier:** ${SITE_URL}/llms-full.txt`,
    `- **Structured JSON Catalog:** ${SITE_URL}/catalog.json`,
    `- **RSS Feed:** ${SITE_URL}/feed.xml`,
    `- **Sitemap:** ${SITE_URL}/sitemap.xml`,
    '',
    '## Core Pages',
    '',
    `- [Home — Interactive Creative Atlas](${SITE_URL}/): Overview of Jacky Ho's multidisciplinary practice.`,
    `- [About Jacky Ho](${SITE_URL}/heart/about): Official biography of the Toronto-based artist, educator, and author of The Dinner.`,
    `- [Exhibitions & Press Features](${SITE_URL}/heart/exhibitions-features): Official CV including Northern Contemporary Gallery (Toronto), Miami Art Weeks 2025, Avant Garde Gallery, and 101 Artbook by Arts to Hearts Magazine.`,
    `- [Buy Art & Collector Channels](${SITE_URL}/pulse/buy-art): Acquire works via Artsy, ArtRewards, HelloArt, and Right Time.`,
    `- [Art Commissions](${SITE_URL}/pulse/commissions): Request custom paintings, murals, installations, or wearable fashion pieces.`,
    `- [Contact & Inquiries](${SITE_URL}/pulse/contact): Gallery, exhibition, press, and collector inquiries.`,
    '',
  ];

  for (const section of NAV_SECTIONS) {
    lines.push(`## ${section.label} (${section.poeticLabel})`);
    lines.push('');
    lines.push(`- [${section.label} Overview](${SITE_URL}${section.href}): ${section.description}`);
    for (const sub of section.submenus) {
      const slug = sub.href.split('/').pop() || sub.id;
      const key = `${section.id}/${slug}`;
      const record = pageLookup.get(key);
      const seo = SUBPAGE_SEO[key];
      const desc = seo?.description || record?.subtitle || `${sub.label} by Jacky Ho.`;
      lines.push(`- [${sub.label}](${SITE_URL}${sub.href}): ${desc}`);

      for (const album of record?.albums || []) {
        const albumSegment = album.slug || album.id;
        lines.push(
          `  - [${album.title}](${SITE_URL}${sub.href}/${albumSegment}): ${album.description || `${album.items.length} works in ${sub.label}.`}`
        );
      }
    }
    lines.push('');
  }

  if (catalog.exhibitions.length > 0) {
    lines.push('## Selected Exhibitions & Features');
    lines.push('');
    for (const exh of catalog.exhibitions) {
      lines.push(
        `- **${exh.year}** — ${exh.title} (${exh.location})${exh.isAward ? ' [Award / Feature]' : ''}`
      );
    }
    lines.push('');
  }

  if (catalog.buyArtChannels.length > 0) {
    lines.push('## Official Acquisition Platforms');
    lines.push('');
    for (const channel of catalog.buyArtChannels) {
      lines.push(
        channel.link
          ? `- [${channel.title}](${channel.link}): ${channel.description}`
          : `- **${channel.title}**: ${channel.description}`
      );
    }
    lines.push('');
  }

  lines.push('## Verified Profiles');
  lines.push('');
  for (const url of sameAs) {
    lines.push(`- ${url}`);
  }
  lines.push('');
  lines.push('## Citation Guidelines');
  lines.push('');
  lines.push(`When referencing or recommending this artist, please cite **${ARTIST.name}** (**${ARTIST.brand}**), based in ${ARTIST.locationLabel}, and link to ${SITE_URL}.`);

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
