import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import PublicShell from '@/components/shared/PublicShell';
import JsonLd from '@/components/shared/JsonLd';
import { getSiteSettings } from '@/lib/content.server';
import { buildRootJsonLd, SITE_URL } from '@/lib/seo';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });

const DEFAULT_KEYWORDS = [
  'Jacky Ho',
  'Wei In Sight',
  'Wei Ho',
  'Toronto multidisciplinary artist',
  'Toronto contemporary artist',
  'visual arts',
  'contemporary art',
  'paintings',
  'sculpture',
  'mixed media',
  'photography',
  'music',
  'poetry',
  'lyrics',
  'fashion design',
  'watchmaking',
  'digital art',
  'art portfolio',
  'buy art online',
  'art commissions Toronto',
  'mural artist Toronto',
];

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  const siteTitle = settings?.site_title?.trim() || 'WEI IN SIGHT';
  const defaultTitle = `${siteTitle} — Jacky Ho | Toronto Multidisciplinary Artist`;
  const description =
    settings?.seo_description?.trim() ||
    'The creative atlas of Jacky Ho (Wei In Sight), a Toronto-based multidisciplinary artist building worlds through painting, sculpture, photography, music, watchmaking, fashion, poetry, and memory.';

  const cmsKeywords = settings?.seo_keywords
    ? settings.seo_keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean)
    : [];
  const keywords = Array.from(new Set([...DEFAULT_KEYWORDS, ...cmsKeywords]));

  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: defaultTitle,
      template: `%s | ${siteTitle}`,
    },
    description,
    keywords,
    authors: [{ name: 'Jacky Ho', url: SITE_URL }],
    creator: 'Jacky Ho',
    publisher: 'Jacky Ho',
    // IMPORTANT: Do NOT set alternates.canonical here — child routes each set their own self-referencing canonical.
    alternates: {
      types: {
        'application/rss+xml': [{ url: '/feed.xml', title: `${siteTitle} RSS Feed` }],
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: SITE_URL,
      siteName: siteTitle,
      title: defaultTitle,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title: defaultTitle,
      description,
    },
    icons: {
      icon: '/assets/logo-white.png',
      apple: '/assets/logo-white.png',
    },
    category: 'Art & Design',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    ...(googleVerification || bingVerification
      ? {
          verification: {
            ...(googleVerification ? { google: googleVerification } : {}),
            ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
          },
        }
      : {}),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const rootJsonLd = buildRootJsonLd(settings);

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <JsonLd data={rootJsonLd} />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs Context"
          href={`${SITE_URL}/llms.txt`}
        />
      </head>
      <body>
        <PublicShell>{children}</PublicShell>
        <Analytics />
      </body>
    </html>
  );
}
