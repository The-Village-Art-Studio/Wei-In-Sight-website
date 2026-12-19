import type { Metadata } from 'next';
import Link from 'next/link';
import HomeClient from '@/components/home/HomeClient';
import JsonLd from '@/components/shared/JsonLd';
import { NAV_SECTIONS } from '@/lib/constants';
import { ARTIST, buildHomeJsonLd, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'WEI IN SIGHT — Jacky Ho | Toronto Multidisciplinary Artist',
  description:
    'The creative atlas of Jacky Ho (Wei In Sight), a Toronto-based multidisciplinary artist working across contemporary painting, sculpture, photography, digital art, music, watchmaking, fashion, poetry, and fiction.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: SITE_URL,
    title: 'WEI IN SIGHT — Jacky Ho | Toronto Multidisciplinary Artist',
    description:
      'Explore the multidisciplinary portfolio of Toronto artist Jacky Ho (Wei In Sight): paintings, sculpture, photography, music, watchmaking, fashion, poetry, exhibitions, and art commissions.',
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <HomeClient />

      {/* Semantic, crawler- and screen-reader-accessible portfolio index */}
      <section className="sr-only" aria-label="Wei In Sight Portfolio Directory">
        <h1>WEI IN SIGHT — Jacky Ho, Toronto Multidisciplinary Artist</h1>
        <p>{ARTIST.shortBio}</p>
        <p>Based in {ARTIST.locationLabel}. Original paintings, commissions, murals, exhibitions, music, and literature.</p>
        <nav aria-label="Full Creative Atlas Directory">
          {NAV_SECTIONS.map((section) => (
            <div key={section.id}>
              <h2>
                <Link href={section.href}>
                  {section.label} — {section.poeticLabel}
                </Link>
              </h2>
              <p>{section.description}</p>
              <ul>
                {section.submenus.map((sub) => (
                  <li key={sub.id}>
                    <Link href={sub.href}>{sub.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </section>
    </>
  );
}
