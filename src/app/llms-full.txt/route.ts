import { NAV_SECTIONS } from '@/lib/constants';
import { getFullCatalog } from '@/lib/content.server';
import { MOCK_CONTENT } from '@/lib/mockContent';
import { ARTIST, getSameAsUrls, SITE_URL, SUBPAGE_SEO, toAbsoluteUrl } from '@/lib/seo';

export const revalidate = 3600;

export async function GET() {
  const catalog = await getFullCatalog();
  const sameAs = getSameAsUrls(catalog.settings);
  const pageLookup = new Map(
    catalog.pages.map((p) => [`${p.sectionKey}/${p.slug}`, p])
  );

  const lines: string[] = [
    `# ${ARTIST.brand} — ${ARTIST.name} (Complete Knowledge Dossier)`,
    '',
    `> ${ARTIST.shortBio}`,
    '',
    `- Canonical Website: ${SITE_URL}`,
    `- Artist Name: ${ARTIST.name} (Wei In Sight / Wei Ho)`,
    `- Location: ${ARTIST.locationLabel}`,
    `- Disciplines: ${ARTIST.knowsAbout.join(', ')}`,
    `- Verified Profiles: ${sameAs.join(' | ')}`,
    '',
    '---',
    '',
    '## Biography',
    '',
    catalog.aboutBio,
    '',
    '---',
    '',
    '## Artistic Philosophy',
    '',
  ];

  const philosophyBlocks = MOCK_CONTENT['heart/philosophy']?.blocks || [];
  for (const block of philosophyBlocks) {
    if (block.type === 'text' && block.content) {
      lines.push(block.content);
      lines.push('');
    } else if (block.type === 'pillar-grid' && block.pillarItems) {
      for (const p of block.pillarItems) {
        lines.push(`- **${p.title}:** ${p.content}`);
      }
      lines.push('');
    } else if (block.type === 'dna-section' && block.dnaItems) {
      lines.push(`**Creative DNA:** ${block.dnaItems.join(', ')}`);
      lines.push('');
    } else if (block.type === 'quote' && block.content) {
      lines.push(`> "${block.content}"`);
      lines.push('');
    }
  }

  lines.push('---', '', '## Exhibitions, Awards & Press Features', '');
  for (const exh of catalog.exhibitions) {
    lines.push(
      `- **${exh.year}** | ${exh.title} | ${exh.location}${exh.isAward ? ' | Award / Feature' : ''}`
    );
  }
  lines.push('');

  lines.push('---', '', '## Official Collector & Acquisition Channels', '');
  for (const channel of catalog.buyArtChannels) {
    lines.push(
      `- **${channel.title}**${channel.link ? ` (${channel.link})` : ''}: ${channel.description}`
    );
  }
  lines.push('');

  lines.push('---', '', '## Complete Portfolio & Artwork Catalog', '');
  for (const section of NAV_SECTIONS) {
    lines.push(`### ${section.label} — ${section.poeticLabel} (${SITE_URL}${section.href})`);
    lines.push(section.description);
    lines.push('');

    for (const sub of section.submenus) {
      const slug = sub.href.split('/').pop() || sub.id;
      const key = `${section.id}/${slug}`;
      const record = pageLookup.get(key);
      if (!record) continue;

      lines.push(`#### ${sub.label}: ${record.title} (${SITE_URL}${sub.href})`);
      if (record.subtitle) lines.push(record.subtitle);
      lines.push('');

      for (const album of record.albums) {
        const albumSegment = album.slug || album.id;
        lines.push(`- **Collection: ${album.title}** (${SITE_URL}${sub.href}/${albumSegment})`);
        if (album.description) lines.push(`  - Description: ${album.description}`);
        for (const item of album.items) {
          const meta = [item.year, item.medium, item.size].filter(Boolean).join(' · ');
          lines.push(
            `  - Work: **${item.title || 'Untitled'}**${meta ? ` (${meta})` : ''}${item.description ? ` — ${item.description}` : ''} | Image: ${toAbsoluteUrl(item.url)}`
          );
        }
      }

      if (record.galleryItems.length > 0) {
        for (const item of record.galleryItems) {
          const meta = [item.year, item.medium, item.size].filter(Boolean).join(' · ');
          lines.push(
            `- Work: **${item.title || 'Untitled'}**${meta ? ` (${meta})` : ''}${item.description ? ` — ${item.description}` : ''} | Image: ${toAbsoluteUrl(item.url)}`
          );
        }
      }
      lines.push('');
    }
  }

  lines.push('---', '', '## Frequently Asked Questions (Direct Answers)', '');
  for (const [key, seo] of Object.entries(SUBPAGE_SEO)) {
    if (!seo.faqs?.length) continue;
    lines.push(`### ${seo.title} (${SITE_URL}/${key})`);
    for (const faq of seo.faqs) {
      lines.push(`**Q: ${faq.question}**`);
      lines.push(`A: ${faq.answer}`);
      lines.push('');
    }
  }

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
