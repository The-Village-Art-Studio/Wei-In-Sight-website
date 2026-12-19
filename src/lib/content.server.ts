import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Album,
  ContentBlock,
  DeepContent,
  ExhibitionItem,
  GalleryItem,
  MOCK_CONTENT,
} from '@/lib/mockContent';
import { NAV_SECTIONS } from '@/lib/constants';
import { isValidImageUrl, SiteSettingsData } from '@/lib/seo';

interface DbAlbumItemRow {
  id: string;
  media_url: string;
  title?: string | null;
  year?: string | null;
  medium?: string | null;
  size?: string | null;
  description?: string | null;
  link?: string | null;
  sort_order?: number | null;
}

interface DbAlbumRow {
  id: string;
  page_id: string;
  slug?: string | null;
  title: string;
  description?: string | null;
  sort_order?: number | null;
  updated_at?: string | null;
  items?: DbAlbumItemRow[] | null;
}

interface DbGalleryRow {
  id: string;
  page_id: string;
  media_url: string;
  title?: string | null;
  year?: string | null;
  medium?: string | null;
  size?: string | null;
  description?: string | null;
  link?: string | null;
  sort_order?: number | null;
  updated_at?: string | null;
}

interface DbExhibitionRow {
  title: string;
  location: string;
  year: string;
  is_award?: boolean | null;
  updated_at?: string | null;
}

interface DbBuyArtRow {
  logo_url: string;
  title: string;
  description?: string | null;
  link?: string | null;
  updated_at?: string | null;
}

interface DbPageRow {
  id: string;
  section_key: string;
  slug: string;
  title?: string | null;
  subtitle?: string | null;
  hero_image_url?: string | null;
  bio?: string | null;
  updated_at?: string | null;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

function getServerSupabase() {
  if (
    !supabaseUrl ||
    !supabaseAnonKey ||
    supabaseUrl.includes('placeholder.supabase.co')
  ) {
    return null;
  }
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export const getSiteSettings = cache(async (): Promise<SiteSettingsData | null> => {
  const client = getServerSupabase();
  if (!client) return null;

  try {
    const { data, error } = await client
      .from('site_settings')
      .select(
        'site_title, site_subtitle, primary_email, instagram_url, youtube_url, spotify_url, apple_music_url, seo_description, seo_keywords'
      )
      .limit(1)
      .maybeSingle();

    if (error || !data) return null;
    return data as SiteSettingsData;
  } catch {
    return null;
  }
});

export interface PageContentResult {
  content: DeepContent | null;
  updatedAt: string | null;
}

export const getPageContent = cache(
  async (sectionId: string, slug: string): Promise<PageContentResult> => {
    const staticContent = MOCK_CONTENT[`${sectionId}/${slug}`] || null;
    const client = getServerSupabase();

    if (!client) {
      return { content: staticContent, updatedAt: null };
    }

    try {
      const { data: pageData, error: pageError } = await client
        .from('pages')
        .select('*')
        .eq('section_key', sectionId)
        .eq('slug', slug)
        .maybeSingle();

      if (pageError || !pageData) {
        return { content: staticContent, updatedAt: null };
      }

      const page = pageData as DbPageRow;

      const [albumsRes, galleryRes, exhRes, buyRes] = await Promise.all([
        client
          .from('albums')
          .select('*, items:album_items(*)')
          .eq('page_id', page.id)
          .order('sort_order'),
        client
          .from('page_gallery_items')
          .select('*')
          .eq('page_id', page.id)
          .order('sort_order'),
        slug === 'exhibitions-features'
          ? client.from('exhibitions').select('*').order('sort_order')
          : Promise.resolve({ data: null }),
        slug === 'buy-art'
          ? client.from('buy_art_items').select('*').order('sort_order')
          : Promise.resolve({ data: null }),
      ]);

      const albums: Album[] = ((albumsRes.data || []) as DbAlbumRow[])
        .slice()
        .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
        .map((album) => {
          const sortedItems = (album.items || [])
            .slice()
            .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));

          return {
            id: album.id,
            slug: album.slug || album.id,
            title: album.title,
            description: album.description || undefined,
            updatedAt: album.updated_at || undefined,
            coverImages: sortedItems.slice(0, 3).map((i) => i.media_url),
            items: sortedItems.map((i) => ({
              id: i.id,
              url: i.media_url,
              title: i.title || '',
              year: i.year || '',
              medium: i.medium || '',
              size: i.size || undefined,
              description: i.description || '',
              link: i.link || undefined,
            })),
          };
        });

      const blocks: ContentBlock[] = [];

      if (slug === 'about') {
        const profilePhotoUrl =
          page.hero_image_url ||
          staticContent?.blocks?.find((b) => b.type === 'profile-photo')?.url ||
          '';
        if (profilePhotoUrl) {
          blocks.push({ type: 'profile-photo', url: profilePhotoUrl });
        }
        const staticAboutText =
          staticContent?.blocks?.find((b) => b.type === 'text')?.content || '';
        blocks.push({
          type: 'text',
          content: page.bio?.trim() ? page.bio : staticAboutText,
        });
      }

      const galleryRows = (galleryRes.data || []) as DbGalleryRow[];
      if (galleryRows.length > 0) {
        blocks.push({
          type: slug === 'audio-visual-work' ? 'video-gallery' : 'gallery',
          items: galleryRows.map((i) => ({
            id: i.id,
            url: i.media_url,
            title: i.title || '',
            year: i.year || '',
            medium: i.medium || '',
            size: i.size || undefined,
            description: i.description || '',
            link: i.link || undefined,
          })),
        });
      }

      if (slug === 'exhibitions-features' && exhRes.data) {
        blocks.push({
          type: 'exhibition-list',
          exhibitionItems: (exhRes.data as DbExhibitionRow[]).map((e) => ({
            title: e.title,
            location: e.location,
            year: e.year,
            isAward: Boolean(e.is_award),
          })),
        });
      }

      if (slug === 'buy-art' && buyRes.data) {
        blocks.push({
          type: 'logo-grid',
          logoItems: (buyRes.data as DbBuyArtRow[]).map((b) => ({
            logoUrl: b.logo_url,
            title: b.title,
            description: b.description || '',
            link: b.link || undefined,
            preserveColor: true,
          })),
        });
      }

      const preserveBlocks =
        staticContent?.blocks?.filter((b) => {
          const managedTypes = ['gallery', 'video-gallery', 'profile-photo'];
          if (slug === 'about') managedTypes.push('text');
          if (slug === 'buy-art') managedTypes.push('logo-grid');
          if (slug === 'exhibitions-features') managedTypes.push('exhibition-list');
          return !managedTypes.includes(b.type);
        }) || [];

      return {
        content: {
          id: page.id,
          slug: page.slug,
          sectionId: page.section_key,
          title:
            page.title !== null && page.title !== undefined
              ? page.title
              : staticContent?.title || '',
          subtitle:
            page.subtitle !== null && page.subtitle !== undefined
              ? page.subtitle
              : staticContent?.subtitle || '',
          heroImage: page.hero_image_url || staticContent?.heroImage || '',
          blocks: [
            ...blocks.filter((b) => b.type === 'profile-photo'),
            ...preserveBlocks,
            ...blocks.filter((b) => b.type !== 'profile-photo'),
          ],
          albums,
        },
        updatedAt: page.updated_at || null,
      };
    } catch {
      return { content: staticContent, updatedAt: null };
    }
  }
);

export interface AlbumContentResult {
  content: DeepContent | null;
  album: Album | null;
  updatedAt: string | null;
}

export const getAlbumContent = cache(
  async (
    sectionId: string,
    slug: string,
    albumId: string
  ): Promise<AlbumContentResult> => {
    const { content, updatedAt: pageUpdatedAt } = await getPageContent(
      sectionId,
      slug
    );

    const matchedInPage = content?.albums?.find(
      (a) => a.id === albumId || a.slug === albumId
    );
    if (matchedInPage) {
      return {
        content,
        album: matchedInPage,
        updatedAt: matchedInPage.updatedAt || pageUpdatedAt,
      };
    }

    const client = getServerSupabase();
    if (!client) {
      return { content, album: null, updatedAt: pageUpdatedAt };
    }

    try {
      const isUUID =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          albumId
        );
      const { data } = await client
        .from('albums')
        .select('*, items:album_items(*)')
        .eq(isUUID ? 'id' : 'slug', albumId)
        .maybeSingle();

      if (!data) {
        return { content, album: null, updatedAt: pageUpdatedAt };
      }

      const albumData = data as DbAlbumRow;
      const sortedItems = (albumData.items || [])
        .slice()
        .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));

      const album: Album = {
        id: albumData.id,
        slug: albumData.slug || albumData.id,
        title: albumData.title,
        description: albumData.description || undefined,
        updatedAt: albumData.updated_at || undefined,
        coverImages: sortedItems.slice(0, 3).map((i) => i.media_url),
        items: sortedItems.map((i) => ({
          id: i.id,
          url: i.media_url,
          title: i.title || '',
          year: i.year || '',
          medium: i.medium || '',
          size: i.size || undefined,
          description: i.description || '',
          link: i.link || undefined,
        })),
      };

      return {
        content,
        album,
        updatedAt: albumData.updated_at || pageUpdatedAt,
      };
    } catch {
      return { content, album: null, updatedAt: pageUpdatedAt };
    }
  }
);

export interface CatalogWorkSummary {
  title: string;
  year: string;
  medium: string;
  size?: string;
  description: string;
  url: string;
}

export interface SitemapPageRecord {
  sectionKey: string;
  slug: string;
  title: string;
  subtitle?: string;
  updatedAt?: string;
  images: string[];
  albums: {
    id: string;
    slug: string;
    title: string;
    description?: string;
    updatedAt?: string;
    images: string[];
    items: CatalogWorkSummary[];
  }[];
  galleryItems: CatalogWorkSummary[];
}

export interface FullCatalogData {
  settings: SiteSettingsData | null;
  aboutBio: string;
  exhibitions: ExhibitionItem[];
  buyArtChannels: { title: string; description: string; link?: string }[];
  pages: SitemapPageRecord[];
  latestUpdatedAt: string | null;
}

export const getFullCatalog = cache(async (): Promise<FullCatalogData> => {
  const settings = await getSiteSettings();
  const client = getServerSupabase();

  const fallbackAbout =
    MOCK_CONTENT['heart/about']?.blocks.find((b) => b.type === 'text')?.content || '';
  const fallbackExhibitions =
    MOCK_CONTENT['heart/exhibitions-features']?.blocks.find(
      (b) => b.type === 'exhibition-list'
    )?.exhibitionItems || [];
  const fallbackBuyArt =
    MOCK_CONTENT['pulse/buy-art']?.blocks
      .find((b) => b.type === 'logo-grid')
      ?.logoItems?.map((b) => ({
        title: b.title,
        description: b.description,
        link: b.link,
      })) || [];

  const pageMap = new Map<string, SitemapPageRecord>();

  for (const section of NAV_SECTIONS) {
    for (const sub of section.submenus) {
      const slug = sub.href.split('/').pop() || sub.id;
      const key = `${section.id}/${slug}`;
      const mock = MOCK_CONTENT[key];
      const images: string[] = [];
      if (isValidImageUrl(mock?.heroImage)) images.push(mock!.heroImage!);

      const albums = (mock?.albums || []).map((a) => ({
        id: a.id,
        slug: a.slug || a.id,
        title: a.title,
        description: a.description,
        images: a.items.map((i) => i.url).filter(isValidImageUrl),
        items: a.items.map((i) => ({
          title: i.title,
          year: i.year,
          medium: i.medium,
          size: i.size,
          description: i.description,
          url: i.url,
        })),
      }));

      const galleryBlock = mock?.blocks.find((b) => b.type === 'gallery');
      const rawGalleryItems = (galleryBlock?.items || []) as (string | GalleryItem)[];
      const galleryItems: CatalogWorkSummary[] = rawGalleryItems
        .filter((i): i is GalleryItem => typeof i === 'object' && isValidImageUrl(i.url))
        .map((i) => ({
          title: i.title || '',
          year: i.year || '',
          medium: i.medium || '',
          size: i.size,
          description: i.description || '',
          url: i.url,
        }));

      for (const gi of galleryItems) images.push(gi.url);

      pageMap.set(key, {
        sectionKey: section.id,
        slug,
        title: mock?.title || sub.label,
        subtitle: mock?.subtitle,
        images: Array.from(new Set(images)),
        albums,
        galleryItems,
      });
    }
  }

  let aboutBio = fallbackAbout;
  let exhibitions = fallbackExhibitions;
  let buyArtChannels = fallbackBuyArt;
  let latestTimestamp = 0;

  const trackDate = (iso?: string | null) => {
    if (!iso) return;
    const ms = Date.parse(iso);
    if (!Number.isNaN(ms) && ms > latestTimestamp) latestTimestamp = ms;
  };

  if (client) {
    try {
      const [pagesRes, albumsRes, galleryRes, exhRes, buyRes] = await Promise.all([
        client.from('pages').select('*'),
        client.from('albums').select('*, items:album_items(*)').order('sort_order'),
        client.from('page_gallery_items').select('*').order('sort_order'),
        client.from('exhibitions').select('*').order('sort_order'),
        client.from('buy_art_items').select('*').order('sort_order'),
      ]);

      const albumsByPage = new Map<string, DbAlbumRow[]>();
      for (const a of (albumsRes.data || []) as DbAlbumRow[]) {
        const list = albumsByPage.get(a.page_id) || [];
        list.push(a);
        albumsByPage.set(a.page_id, list);
        trackDate(a.updated_at);
      }

      const galleryByPage = new Map<string, DbGalleryRow[]>();
      for (const g of (galleryRes.data || []) as DbGalleryRow[]) {
        const list = galleryByPage.get(g.page_id) || [];
        list.push(g);
        galleryByPage.set(g.page_id, list);
        trackDate(g.updated_at);
      }

      for (const p of (pagesRes.data || []) as DbPageRow[]) {
        trackDate(p.updated_at);
        const key = `${p.section_key}/${p.slug}`;
        const existing = pageMap.get(key);

        if (p.section_key === 'heart' && p.slug === 'about' && p.bio?.trim()) {
          aboutBio = p.bio.trim();
        }

        const pageAlbums = (albumsByPage.get(p.id) || [])
          .slice()
          .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
          .map((a) => {
            const items = (a.items || [])
              .slice()
              .sort((x, y) => (x.sort_order || 0) - (y.sort_order || 0));
            return {
              id: a.id,
              slug: a.slug || a.id,
              title: a.title,
              description: a.description || undefined,
              updatedAt: a.updated_at || undefined,
              images: items.map((i) => i.media_url).filter(isValidImageUrl),
              items: items.map((i) => ({
                title: i.title || '',
                year: i.year || '',
                medium: i.medium || '',
                size: i.size || undefined,
                description: i.description || '',
                url: i.media_url,
              })),
            };
          });

        const pageGallery = (galleryByPage.get(p.id) || [])
          .slice()
          .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
          .filter((i) => isValidImageUrl(i.media_url))
          .map((i) => ({
            title: i.title || '',
            year: i.year || '',
            medium: i.medium || '',
            size: i.size || undefined,
            description: i.description || '',
            url: i.media_url,
          }));

        const images: string[] = [];
        if (isValidImageUrl(p.hero_image_url)) images.push(p.hero_image_url);
        for (const g of pageGallery) images.push(g.url);
        for (const a of pageAlbums) {
          if (a.images[0]) images.push(a.images[0]);
        }

        pageMap.set(key, {
          sectionKey: p.section_key,
          slug: p.slug,
          title: p.title || existing?.title || p.slug,
          subtitle: p.subtitle || existing?.subtitle,
          updatedAt: p.updated_at || undefined,
          images: Array.from(new Set(images)),
          albums: pageAlbums,
          galleryItems: pageGallery,
        });
      }

      if (exhRes.data && exhRes.data.length > 0) {
        exhibitions = (exhRes.data as DbExhibitionRow[]).map((e) => {
          trackDate(e.updated_at);
          return {
            title: e.title,
            location: e.location,
            year: e.year,
            isAward: Boolean(e.is_award),
          };
        });
      }

      if (buyRes.data && buyRes.data.length > 0) {
        buyArtChannels = (buyRes.data as DbBuyArtRow[]).map((b) => {
          trackDate(b.updated_at);
          return {
            title: b.title,
            description: b.description || '',
            link: b.link || undefined,
          };
        });
      }
    } catch {
      // Fallback to static catalog
    }
  }

  return {
    settings,
    aboutBio,
    exhibitions,
    buyArtChannels,
    pages: Array.from(pageMap.values()),
    latestUpdatedAt: latestTimestamp ? new Date(latestTimestamp).toISOString() : null,
  };
});
