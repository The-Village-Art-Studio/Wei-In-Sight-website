import { NAV_SECTIONS, Section } from '@/lib/constants';
import { Album, DeepContent, ExhibitionItem, GalleryItem } from '@/lib/mockContent';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.weiinsight.com'
).replace(/\/+$/, '');

export const ARTIST = {
  name: 'Jacky Ho',
  brand: 'WEI IN SIGHT',
  alternateNames: ['Wei In Sight', 'Wei Ho'],
  jobTitle: 'Multidisciplinary Artist',
  city: 'Toronto',
  region: 'Ontario',
  country: 'Canada',
  locationLabel: 'Toronto, Ontario, Canada',
  tagline: 'The creative atlas of Jacky Ho',
  shortBio:
    'Jacky Ho (Wei In Sight) is a Toronto-based multidisciplinary artist working across painting, sculpture, photography, digital art, music, poetry, watchmaking, and fashion.',
  defaultSocials: [
    'https://www.instagram.com/weiinsight/',
    'https://www.tiktok.com/@weiinsight',
    'https://open.spotify.com/artist/4DebGnDY4FnrE3cy6PrWWK',
    'https://music.apple.com/ca/artist/the-prof/1733168743',
    'https://music.youtube.com/channel/UCfG9SAkCC8sNDAKV5qbOSZA',
  ],
  knowsAbout: [
    'Contemporary Art',
    'Visual Arts',
    'Oil Painting',
    'Acrylic Painting',
    'Sculpture',
    'Fine Art Photography',
    'Digital Art',
    'Mixed Media Art',
    'Installation Art',
    'Mural Art',
    'Watchmaking',
    'Horology',
    'Avant-Garde Fashion Design',
    'Music Production',
    'Cinematic Soundscapes',
    'Poetry',
    'Songwriting and Lyrics',
    'Contemporary Romance Fiction',
  ],
};

export interface FAQItem {
  question: string;
  answer: string;
}

export interface RouteSeoOverride {
  title: string;
  description: string;
  keywords: string[];
  faqs?: FAQItem[];
}

export const SECTION_SEO: Record<string, RouteSeoOverride> = {
  sight: {
    title: 'Sight — Visual Arts, Paintings, Photography & Sculpture',
    description:
      'Explore visual arts by Toronto multidisciplinary artist Jacky Ho (Wei In Sight): contemporary paintings, fine art photography, sculpture, and digital arts.',
    keywords: [
      'Jacky Ho visual arts',
      'Wei In Sight paintings',
      'Toronto contemporary artist',
      'contemporary paintings',
      'fine art photography',
      'sculpture portfolio',
      'digital art archive',
    ],
  },
  sound: {
    title: 'Sound — Original Music, Audio-Visual Work & Streaming',
    description:
      'Listen to original conceptual soundscapes, cinematic scores, and audio-visual works by Jacky Ho (Wei In Sight) on Spotify, Apple Music, and YouTube Music.',
    keywords: [
      'Jacky Ho music',
      'Wei In Sight sound',
      'conceptual soundscapes',
      'cinematic scores',
      'audio-visual art',
    ],
  },
  touch: {
    title: 'Touch — Mixed Media, Installations, Murals, Watchmaking & Fashion',
    description:
      'Discover tactile works by Jacky Ho (Wei In Sight): mixed media art, large-scale installations and murals, horological watchmaking, and wearable fashion.',
    keywords: [
      'mixed media art Toronto',
      'mural artist Toronto',
      'art installations',
      'independent watchmaking art',
      'wearable art fashion',
    ],
  },
  voice: {
    title: 'Voice — Original Poems & Lyrics',
    description:
      'Read original poems and song lyrics by Jacky Ho (Wei In Sight), shaped by memory, rhythm, migration, and emotional residue.',
    keywords: ['Jacky Ho poetry', 'Wei In Sight poems', 'original song lyrics', 'contemporary poetry'],
  },
  dream: {
    title: 'Dream — Novels, The Dinner & Story World',
    description:
      'Enter the literary world of Jacky Ho (Wei In Sight), including the contemporary romance novel The Dinner, worldbuilding notes, and selected quotes.',
    keywords: ['Jacky Ho novel', 'The Dinner novel', 'Wei In Sight quotes', 'contemporary romance fiction'],
  },
  heart: {
    title: 'Heart — About Jacky Ho, Philosophy, Journey & Exhibitions',
    description:
      'Learn about Toronto-based multidisciplinary artist Jacky Ho (Wei In Sight): artist biography, creative philosophy, artistic journey, exhibitions, and press features.',
    keywords: [
      'Jacky Ho artist biography',
      'Wei In Sight about',
      'Toronto multidisciplinary artist',
      'art exhibitions Toronto',
      'Miami Art Weeks artist',
    ],
  },
  pulse: {
    title: 'Pulse — Buy Original Art, Commissions & Contact',
    description:
      'Collect original paintings and fine art editions by Jacky Ho (Wei In Sight), request custom art or mural commissions, or inquire about exhibitions and press.',
    keywords: [
      'buy Jacky Ho art',
      'commission painting Toronto',
      'Toronto mural commission',
      'collect contemporary art',
      'contact Wei In Sight',
    ],
  },
};

export const SUBPAGE_SEO: Record<string, RouteSeoOverride> = {
  'sight/paintings': {
    title: 'Paintings — Contemporary Oil & Mixed Media Works',
    description:
      'View original contemporary paintings and curated series by Toronto artist Jacky Ho (Wei In Sight), exploring memory, atmosphere, impasto texture, and light.',
    keywords: ['Jacky Ho paintings', 'Toronto oil paintings', 'contemporary abstract paintings', 'Wei In Sight art'],
  },
  'sight/photography': {
    title: 'Photography — Fine Art & Atmospheric Visual Studies',
    description:
      'Explore fine art photography collections by Jacky Ho (Wei In Sight), capturing light, urban stillness, human presence, and cinematic atmosphere.',
    keywords: ['Jacky Ho photography', 'Toronto fine art photography', 'cinematic photography portfolio'],
  },
  'sight/sculpture': {
    title: 'Sculpture — Contemporary Three-Dimensional Works',
    description:
      'Discover sculptural works and tactile 3D forms by Toronto multidisciplinary artist Jacky Ho (Wei In Sight).',
    keywords: ['Jacky Ho sculpture', 'contemporary sculpture Toronto', 'mixed media sculpture'],
  },
  'sight/collections': {
    title: 'Digital Arts — Generative & New Media Archive',
    description:
      'Explore digital art, generative visual studies, and new media collections by Jacky Ho (Wei In Sight).',
    keywords: ['Jacky Ho digital art', 'new media art', 'generative art portfolio', 'Wei In Sight digital arts'],
  },
  'sound/streaming-platforms': {
    title: 'Streaming Platforms — Listen on Spotify, Apple Music & YouTube Music',
    description:
      'Stream original music, conceptual soundscapes, and cinematic compositions by Jacky Ho (Wei In Sight) on Spotify, Apple Music, and YouTube Music.',
    keywords: ['Jacky Ho Spotify', 'Wei In Sight music', 'Apple Music', 'YouTube Music'],
  },
  'sound/audio-visual-work': {
    title: 'Audio-Visual Work — Music Visualizers & Experimental Film',
    description:
      'Watch audio-visual art pieces, cinematic scores, and visualizers created by Jacky Ho (Wei In Sight).',
    keywords: ['audio-visual art', 'music visualizers', 'experimental video art', 'Jacky Ho video'],
  },
  'sound/music-archive': {
    title: 'Music Archive — Experimental Audio & Sound Studies',
    description:
      'Browse the archived soundscapes, studio sessions, and experimental compositions of Jacky Ho (Wei In Sight).',
    keywords: ['music archive', 'sound art', 'experimental audio', 'Jacky Ho sound'],
  },
  'touch/mixed-media': {
    title: 'Mixed Media Art — Tactile Material Studies',
    description:
      'Explore mixed media artworks combining organic textures, paint, wood, resin, and found materials by Toronto artist Jacky Ho (Wei In Sight).',
    keywords: ['mixed media artist Toronto', 'tactile mixed media art', 'Jacky Ho mixed media'],
  },
  'touch/material-experiments': {
    title: 'Installations & Murals — Large-Scale Spatial Art',
    description:
      'View large-scale art installations, public and private murals, and spatial material experiments by Jacky Ho (Wei In Sight).',
    keywords: ['Toronto mural artist', 'installation art Toronto', 'large-scale mural commission', 'Jacky Ho murals'],
  },
  'touch/watchmaking': {
    title: 'Watchmaking — Horology & Custom Timepiece Art',
    description:
      'Discover horological art, micro-mechanical craftsmanship, and timepiece collaborations by Jacky Ho (Wei In Sight).',
    keywords: ['artistic watchmaking', 'horology art', 'custom timepiece design', 'Jacky Ho watches'],
  },
  'touch/fashion': {
    title: 'Fashion — Wearable Art & Conceptual Garments',
    description:
      'Explore bespoke wearable art, avant-garde silhouettes, and hand-dyed textile explorations by Jacky Ho (Wei In Sight).',
    keywords: ['wearable art Toronto', 'avant-garde fashion art', 'bespoke fashion design', 'Jacky Ho fashion'],
  },
  'voice/poems': {
    title: 'Poems — Original Contemporary Poetry',
    description:
      'Read original poems by Jacky Ho (Wei In Sight) exploring memory, silence, longing, and human connection.',
    keywords: ['Jacky Ho poems', 'contemporary poetry', 'Wei In Sight writing'],
  },
  'voice/lyrics': {
    title: 'Lyrics — Original Songwriting & Verse',
    description:
      'Read original lyrics and vocal compositions written by multidisciplinary artist Jacky Ho (Wei In Sight).',
    keywords: ['Jacky Ho lyrics', 'original song lyrics', 'Wei In Sight songwriting'],
  },
  'dream/novels': {
    title: 'Novels — The Dinner & Literary Worlds',
    description:
      'Discover the literary fiction of Jacky Ho (Wei In Sight), including the contemporary romance novel The Dinner and visual story archives.',
    keywords: ['The Dinner Jacky Ho', 'contemporary romance novel', 'artist author Toronto'],
  },
  'dream/quotes': {
    title: 'Quotes — Fragments & Reflections from Wei In Sight',
    description:
      'Selected literary quotes, aphorisms, and poetic reflections from the creative world of Jacky Ho (Wei In Sight).',
    keywords: ['Wei In Sight quotes', 'Jacky Ho quotes', 'art philosophy quotes'],
  },
  'heart/about': {
    title: 'About Jacky Ho (Wei In Sight) — Toronto Multidisciplinary Artist',
    description:
      'Official biography of Jacky Ho (Wei In Sight), a Toronto-based multidisciplinary artist, educator, and author working across painting, sculpture, photography, music, watchmaking, and literature.',
    keywords: [
      'Who is Jacky Ho',
      'Who is Wei In Sight',
      'Toronto multidisciplinary artist',
      'Jacky Ho biography',
      'Wei Ho artist',
    ],
    faqs: [
      {
        question: 'Who is Jacky Ho (Wei In Sight)?',
        answer:
          'Jacky Ho, known creatively as Wei In Sight, is a Toronto-based multidisciplinary artist, educator, and author working across painting, sculpture, photography, digital art, music, poetry, watchmaking, fashion, and fiction.',
      },
      {
        question: 'Where is Jacky Ho based?',
        answer:
          'Jacky Ho is based in Toronto, Ontario, Canada, with exhibitions and collectors across North America including Toronto and Miami.',
      },
      {
        question: 'What does the name "Wei In Sight" mean?',
        answer:
          'Wei In Sight honors the name Wei Ho, given to Jacky by his grandfather (a fine art teacher), and reflects his desire to create work that lingers in people’s sight as memory, atmosphere, and emotional trace.',
      },
      {
        question: 'What book has Jacky Ho written?',
        answer:
          'Jacky Ho wrote The Dinner, a contemporary romance novel originally inspired by a romantic watercolor series exploring intimacy, memory, healing, and human connection.',
      },
    ],
  },
  'heart/philosophy': {
    title: 'Artist Philosophy — Expression Over Perfection',
    description:
      'Read the creative manifesto and six artistic pillars of Jacky Ho (Wei In Sight): expression over perfection, medium as language, and memory as material.',
    keywords: ['Jacky Ho artist statement', 'Wei In Sight philosophy', 'contemporary art manifesto'],
  },
  'heart/journey': {
    title: 'Artistic Journey — Creative Milestones',
    description:
      'Follow the visual and personal milestones behind the multidisciplinary practice of Jacky Ho (Wei In Sight).',
    keywords: ['Jacky Ho journey', 'artist career milestones', 'Wei In Sight story'],
  },
  'heart/exhibitions-features': {
    title: 'Exhibitions, Awards & Press Features — Artist CV',
    description:
      'Official exhibition history and press features for Jacky Ho (Wei In Sight), including Northern Contemporary Gallery (Toronto), Miami Art Weeks 2025, Avant Garde Gallery, and 101 Artbook by Arts to Hearts Magazine.',
    keywords: [
      'Jacky Ho exhibitions',
      'Toronto art gallery exhibitions',
      'Miami Art Weeks 2025 artist',
      'Arts to Hearts Magazine 101 Artbook',
      'Northern Contemporary Gallery Toronto',
    ],
  },
  'pulse/buy-art': {
    title: 'Buy Art — Collect Original Paintings, Prints & Timepieces',
    description:
      'Acquire original fine art, curated prints, gallery pieces, and horological collaborations by Jacky Ho (Wei In Sight) via Artsy, ArtRewards, HelloArt, and Right Time.',
    keywords: [
      'buy Jacky Ho art',
      'Wei In Sight Artsy',
      'ArtRewards prints',
      'HelloArt Toronto',
      'Right Time watch collaboration',
      'collect contemporary art Toronto',
    ],
    faqs: [
      {
        question: 'Where can I buy original artworks or prints by Jacky Ho (Wei In Sight)?',
        answer:
          'Collectors can acquire works through official partner platforms listed on this page, including Artsy (fine art & gallery pieces), ArtRewards (curated editions & prints), HelloArt (venue exhibitions across North America), and Right Time (horological collaborations), or by inquiring directly through the Contact page.',
      },
      {
        question: 'Does Jacky Ho ship artworks internationally?',
        answer:
          'Yes. Original works and editions can be arranged through partner galleries or direct studio inquiry from Toronto for domestic and international collectors.',
      },
      {
        question: 'Can I inquire about a specific painting or sculpture from the portfolio?',
        answer:
          'Yes. Visit the Contact or Commissions page and mention the artwork title and collection name to check availability, pricing, and framing or shipping details.',
      },
    ],
  },
  'pulse/commissions': {
    title: 'Art Commissions — Custom Paintings, Murals, Installations & Fashion',
    description:
      'Commission bespoke paintings, public or residential murals, tactile installations, or wearable fashion pieces from Toronto multidisciplinary artist Jacky Ho (Wei In Sight).',
    keywords: [
      'art commission Toronto',
      'custom painting commission',
      'hire mural artist Toronto',
      'custom art installation',
      'bespoke wearable art commission',
    ],
    faqs: [
      {
        question: 'What types of commissions does Jacky Ho accept?',
        answer:
          'Jacky Ho accepts commissions for custom paintings, public and private murals, tactile spatial installations, and bespoke wearable fashion artifacts.',
      },
      {
        question: 'How do I request a custom art commission?',
        answer:
          'Submit the commission form on this page with your project focus (painting, mural, installation, or fashion), estimated budget, timeline, and creative vision. Jacky responds directly to discuss scope and next steps.',
      },
      {
        question: 'Do you take commissions outside Toronto?',
        answer:
          'Yes. While based in Toronto, Ontario, commissioned paintings, wearable pieces, and select installation or mural collaborations can be coordinated for clients across North America and internationally.',
      },
    ],
  },
  'pulse/contact': {
    title: 'Contact Jacky Ho (Wei In Sight) — Exhibitions, Press & Inquiries',
    description:
      'Get in touch with Toronto multidisciplinary artist Jacky Ho (Wei In Sight) for gallery exhibitions, press features, collaborations, acquisitions, or general inquiries.',
    keywords: ['contact Jacky Ho', 'Wei In Sight email', 'art gallery inquiry Toronto', 'press inquiry artist'],
    faqs: [
      {
        question: 'How quickly does Jacky Ho respond to inquiries?',
        answer:
          'Studio, gallery, press, and collector inquiries submitted through the contact form typically receive a response within 2 to 3 business days.',
      },
      {
        question: 'Can galleries, curators, or media reach out for exhibitions and interviews?',
        answer:
          'Yes. Select "Exhibition / Gallery" or "Press / Media" in the inquiry form to connect directly regarding exhibitions, curatorial features, interviews, or speaking invitations.',
      },
    ],
  },
};

export interface SiteSettingsData {
  site_title?: string | null;
  site_subtitle?: string | null;
  primary_email?: string | null;
  instagram_url?: string | null;
  youtube_url?: string | null;
  spotify_url?: string | null;
  apple_music_url?: string | null;
  seo_description?: string | null;
  seo_keywords?: string | null;
}

export function toAbsoluteUrl(pathOrUrl: string | null | undefined): string {
  if (!pathOrUrl) return `${SITE_URL}/opengraph-image`;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

export function isValidImageUrl(url: string | null | undefined): url is string {
  if (!url || !url.trim()) return false;
  if (url.includes('youtube.com') || url.includes('youtu.be')) return false;
  return true;
}

export function formatArtworkAlt(item: Pick<GalleryItem, 'title' | 'medium' | 'year'>, context?: string): string {
  const parts: string[] = [];
  if (item.title) parts.push(item.title);
  if (item.medium) parts.push(item.medium);
  if (item.year) parts.push(`(${item.year})`);
  if (context && !parts.length) parts.push(context);
  parts.push('by Jacky Ho (Wei In Sight)');
  return parts.join(' — ');
}

export function getSameAsUrls(settings?: SiteSettingsData | null): string[] {
  const candidates = [
    ...ARTIST.defaultSocials,
    settings?.instagram_url,
    settings?.youtube_url,
    settings?.spotify_url,
    settings?.apple_music_url,
  ].filter((u): u is string => Boolean(u && u.trim() && u.startsWith('http')));

  // Deduplicate cleanly (stripping tracking query params)
  const seen = new Set<string>();
  const cleaned: string[] = [];
  for (const raw of candidates) {
    try {
      const parsed = new URL(raw);
      parsed.search = '';
      const normalized = parsed.toString().replace(/\/+$/, '');
      if (!seen.has(normalized)) {
        seen.add(normalized);
        cleaned.push(parsed.toString());
      }
    } catch {
      // ignore invalid URLs
    }
  }
  return cleaned;
}

export function buildRootJsonLd(settings?: SiteSettingsData | null) {
  const sameAs = getSameAsUrls(settings);
  const description =
    settings?.seo_description?.trim() ||
    'The creative atlas of Jacky Ho (Wei In Sight) — a Toronto-based multidisciplinary artist building worlds through painting, sculpture, photography, music, watchmaking, fashion, poetry, and fiction.';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: ARTIST.name,
        alternateName: ARTIST.alternateNames,
        url: SITE_URL,
        image: `${SITE_URL}/assets/art/sight_photography_preview_1776626984989.png`,
        description: ARTIST.shortBio,
        jobTitle: ARTIST.jobTitle,
        homeLocation: {
          '@type': 'Place',
          name: ARTIST.locationLabel,
          address: {
            '@type': 'PostalAddress',
            addressLocality: ARTIST.city,
            addressRegion: ARTIST.region,
            addressCountry: 'CA',
          },
        },
        knowsAbout: ARTIST.knowsAbout,
        sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: settings?.site_title?.trim() || ARTIST.brand,
        alternateName: 'Wei In Sight — Jacky Ho',
        description,
        publisher: { '@id': `${SITE_URL}/#person` },
        author: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en-US',
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: 'WEI IN SIGHT — Jacky Ho | Multidisciplinary Artist Portfolio',
        description: ARTIST.shortBio,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        hasPart: NAV_SECTIONS.map((s) => ({
          '@type': 'CollectionPage',
          name: `${s.label} — ${s.poeticLabel}`,
          url: `${SITE_URL}${s.href}`,
          description: s.description,
        })),
      },
      buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }]),
    ],
  };
}

export function buildSectionJsonLd(section: Section) {
  const sectionUrl = `${SITE_URL}${section.href}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${sectionUrl}#webpage`,
        url: sectionUrl,
        name: `${section.label} — ${section.poeticLabel}`,
        description: section.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        author: { '@id': `${SITE_URL}/#person` },
        mainEntity: {
          '@type': 'ItemList',
          name: `${section.label} Destinations`,
          itemListElement: section.submenus.map((sub, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: sub.label,
            url: `${SITE_URL}${sub.href}`,
          })),
        },
      },
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: `${section.label} (${section.poeticLabel})`, path: section.href },
      ]),
    ],
  };
}

export function buildContentPageJsonLd(
  section: Section,
  slug: string,
  submenuLabel: string,
  content: DeepContent | null
) {
  const path = `/${section.id}/${slug}`;
  const pageUrl = `${SITE_URL}${path}`;
  const seoOverride = SUBPAGE_SEO[`${section.id}/${slug}`];
  const graph: Record<string, unknown>[] = [];

  // 1. Breadcrumbs
  graph.push(
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: section.label, path: section.href },
      { name: content?.title || submenuLabel, path },
    ])
  );

  // 2. Primary WebPage / Entity Type
  const pageType =
    slug === 'about'
      ? 'ProfilePage'
      : slug === 'contact'
        ? 'ContactPage'
        : slug === 'philosophy' || slug === 'journey'
          ? 'AboutPage'
          : 'CollectionPage';

  const pageNode: Record<string, unknown> = {
    '@type': pageType,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: seoOverride?.title || content?.title || submenuLabel,
    description: seoOverride?.description || content?.subtitle || section.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    author: { '@id': `${SITE_URL}/#person` },
    inLanguage: 'en-US',
  };

  if (slug === 'about') {
    pageNode.mainEntity = { '@id': `${SITE_URL}/#person` };
  }

  if (content?.heroImage && isValidImageUrl(content.heroImage)) {
    pageNode.primaryImageOfPage = {
      '@type': 'ImageObject',
      url: toAbsoluteUrl(content.heroImage),
    };
  }

  graph.push(pageNode);

  // 3. Albums ItemList
  if (content?.albums && content.albums.length > 0) {
    graph.push({
      '@type': 'ItemList',
      name: `${content.title || submenuLabel} Collections`,
      itemListElement: content.albums.map((album, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: album.title,
        description: album.description || undefined,
        url: `${SITE_URL}${path}/${album.slug || album.id}`,
        image: album.coverImages?.[0] ? toAbsoluteUrl(album.coverImages[0]) : undefined,
      })),
    });
  }

  // 4. Flat Gallery / Video Items
  if (content?.blocks) {
    for (const block of content.blocks) {
      if (block.type === 'gallery' && Array.isArray(block.items) && block.items.length > 0) {
        const works = (block.items as GalleryItem[])
          .filter((item) => typeof item === 'object' && Boolean(item.url))
          .map((item) => ({
            '@type': 'VisualArtwork',
            name: item.title || 'Untitled Work',
            creator: { '@id': `${SITE_URL}/#person` },
            artMedium: item.medium || undefined,
            dateCreated: item.year || undefined,
            size: item.size || undefined,
            description: item.description || undefined,
            image: toAbsoluteUrl(item.url),
            url: pageUrl,
          }));
        if (works.length > 0) {
          graph.push({
            '@type': 'ImageGallery',
            name: content.title || submenuLabel,
            url: pageUrl,
            creator: { '@id': `${SITE_URL}/#person` },
            hasPart: works,
          });
        }
      }

      if (block.type === 'exhibition-list' && block.exhibitionItems?.length) {
        graph.push({
          '@type': 'ItemList',
          name: 'Exhibitions and Press Features — Jacky Ho (Wei In Sight)',
          itemListElement: block.exhibitionItems.map((exh: ExhibitionItem, idx: number) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': exh.isAward ? 'CreativeWork' : 'ExhibitionEvent',
              name: exh.title,
              startDate: exh.year,
              location: {
                '@type': 'Place',
                name: exh.location,
              },
              organizer: { '@id': `${SITE_URL}/#person` },
            },
          })),
        });
      }
    }
  }

  // 5. Commissions Service schema
  if (slug === 'commissions') {
    graph.push({
      '@type': 'Service',
      name: 'Custom Art Commissions — Jacky Ho (Wei In Sight)',
      serviceType: ['Custom Painting', 'Mural Art', 'Art Installation', 'Wearable Fashion Art'],
      provider: { '@id': `${SITE_URL}/#person` },
      areaServed: ['Toronto', 'Canada', 'United States', 'Worldwide'],
      url: pageUrl,
      description:
        'Bespoke commissioned paintings, public and residential murals, tactile installations, and custom wearable fashion by multidisciplinary artist Jacky Ho.',
    });
  }

  // 6. FAQPage schema (AEO)
  if (seoOverride?.faqs && seoOverride.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: seoOverride.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildAlbumJsonLd(
  section: Section,
  slug: string,
  content: DeepContent,
  album: Album
) {
  const albumSegment = album.slug || album.id;
  const parentPath = `/${section.id}/${slug}`;
  const albumPath = `${parentPath}/${albumSegment}`;
  const albumUrl = `${SITE_URL}${albumPath}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: section.label, path: section.href },
        { name: content.title, path: parentPath },
        { name: album.title, path: albumPath },
      ]),
      {
        '@type': 'ImageGallery',
        '@id': `${albumUrl}#gallery`,
        url: albumUrl,
        name: `${album.title} — ${content.title}`,
        description:
          album.description ||
          `${album.title}, a curated collection of ${album.items.length} works by Jacky Ho (Wei In Sight).`,
        creator: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        numberOfItems: album.items.length,
        hasPart: album.items.map((item) => ({
          '@type': 'VisualArtwork',
          name: item.title || 'Untitled Work',
          creator: { '@id': `${SITE_URL}/#person` },
          artMedium: item.medium || undefined,
          dateCreated: item.year || undefined,
          size: item.size || undefined,
          description: item.description || undefined,
          image: toAbsoluteUrl(item.url),
          url: albumUrl,
        })),
      },
    ],
  };
}
