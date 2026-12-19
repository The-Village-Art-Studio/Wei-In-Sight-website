'use client';

import type { Section, SubMenu } from '@/lib/constants';
import type { DeepContent, GalleryItem } from '@/lib/mockContent';
import type { FAQItem } from '@/lib/seo';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import SectionHero from '@/components/editorial/SectionHero';
import MediaGrid from '@/components/editorial/MediaGrid';
import VideoGrid from '@/components/editorial/VideoGrid';
import AudioBlock from '@/components/editorial/AudioBlock';
import ProseBlock from '@/components/editorial/ProseBlock';
import LogoGrid from '@/components/editorial/LogoGrid';
import PulseForm from '@/components/editorial/PulseForm';
import ExhibitionList from '@/components/editorial/ExhibitionList';
import ProjectFolder from '@/components/editorial/ProjectFolder';
import FaqSection from '@/components/editorial/FaqSection';

const itemVariants: Variants = {
  hidden: { opacity: 0.95, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

interface ContentPageClientProps {
  section: Section;
  slug: string;
  activeSubmenu: SubMenu;
  content: DeepContent | null;
  faqs?: FAQItem[];
}

export default function ContentPageClient({
  section,
  slug,
  activeSubmenu,
  content,
  faqs,
}: ContentPageClientProps) {
  const useAlbumLayout = Boolean(content?.albums && content.albums.length > 0);
  const pageHeading = content?.title || activeSubmenu.label;

  return (
    <motion.div
      initial={{ opacity: 0.95 }}
      animate={{ opacity: 1 }}
      className="content-page page-container"
    >
      <nav className="breadcrumb text-xs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span className="sep" aria-hidden="true">/</span>
        <Link href={section.href}>{section.label}</Link>
        <span className="sep" aria-hidden="true">/</span>
        <span className="current" aria-current="page">{activeSubmenu.label}</span>
      </nav>

      {/* Reusing SectionHero in compact mode for sub-pages (non-h1) */}
      <SectionHero section={section} compact />

      <article className="content-container">
        {content?.heroImage && slug !== 'about' ? (
          <motion.div
            initial={{ opacity: 0.95, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="page-hero-section"
          >
            <div className="hero-image-container">
              <Image
                src={content.heroImage}
                alt={`${pageHeading} — ${section.poeticLabel} by Jacky Ho (Wei In Sight)`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1200px"
                className="hero-image"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <header className="page-header">
              <h1 className="hero-title">{pageHeading}</h1>
              {content?.subtitle && <p className="hero-subtitle">{content.subtitle}</p>}
            </header>
          </motion.div>
        ) : (
          <header className="page-header no-hero">
            <h1 className="hero-title">{pageHeading}</h1>
            {content?.subtitle && <p className="hero-subtitle">{content.subtitle}</p>}
          </header>
        )}

        <div className="content-blocks">
          {useAlbumLayout ? (
            <div className="album-grid">
              {content!.albums!.map((album, idx) => (
                <ProjectFolder
                  key={album.id}
                  id={album.id}
                  title={album.title}
                  description={album.description}
                  images={album.items.map((item) => item.url)}
                  href={`/${section.id}/${slug}/${album.slug || album.id}`}
                  index={idx}
                />
              ))}
            </div>
          ) : content ? (
            content.blocks.map((block, idx) => {
              switch (block.type) {
                case 'text':
                  return <ProseBlock key={idx} content={block.content!} />;
                case 'quote':
                  return <ProseBlock key={idx} content={block.content!} type="quote" />;
                case 'gallery':
                  return <MediaGrid key={idx} items={block.items as (string | GalleryItem)[]} columns={4} />;
                case 'video-gallery':
                  return <VideoGrid key={idx} items={block.items as GalleryItem[]} columns={3} />;
                case 'audio':
                  return (
                    <AudioBlock
                      key={idx}
                      title={block.caption || 'Untitled Track'}
                      duration={block.metadata?.duration}
                      platform={block.metadata?.platform}
                    />
                  );
                case 'logo-grid':
                  return <LogoGrid key={idx} items={block.logoItems || []} />;
                case 'form':
                  return <PulseForm key={idx} formType={block.formType || 'contact'} />;
                case 'pillar-grid':
                  return (
                    <motion.div
                      key={idx}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={itemVariants}
                      className="pillar-grid-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 my-20"
                    >
                      {block.pillarItems?.map((pillar, pIdx) => (
                        <div key={pIdx} className="pillar-card p-10 glass rounded-2xl border border-white/5 hover:border-pink-500/20 transition-all group">
                          <h3 className="text-pink-500 font-bold uppercase tracking-widest text-sm mb-4 group-hover:text-pink-400 transition-colors">
                            {pillar.title}
                          </h3>
                          <p className="text-white/60 text-base leading-relaxed group-hover:text-white/80 transition-colors">
                            {pillar.content}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  );

                case 'dna-section':
                  return (
                    <motion.div
                      key={idx}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={itemVariants}
                      className="dna-section-container my-16 p-12 glass rounded-3xl text-center border-y border-white/10"
                    >
                      <span className="block text-[10px] tracking-[0.3em] uppercase text-white/30 mb-8">{block.caption || 'CREATIVE DNA'}</span>
                      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                        {block.dnaItems?.map((item, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-8">
                            <span className="text-base md:text-lg tracking-wide uppercase text-white/80 hover:text-pink-500 transition-colors cursor-default">{item}</span>
                            {dIdx < (block.dnaItems?.length || 0) - 1 && (
                              <span className="h-1 w-1 rounded-full bg-pink-500/40"></span>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  );

                case 'exhibition-list':
                  return <ExhibitionList key={idx} items={block.exhibitionItems || []} />;
                case 'profile-photo':
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0.95, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="profile-photo-container"
                    >
                      <div className="profile-photo-ring">
                        <div className="profile-photo-inner">
                          <Image
                            src={block.url || ''}
                            alt="Portrait of Jacky Ho (Wei In Sight), Toronto multidisciplinary artist"
                            fill
                            priority
                            sizes="440px"
                            className="profile-photo-img"
                            style={{ objectFit: 'cover' }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                default:
                  return null;
              }
            })
          ) : (
            <div className="placeholder-message glass" style={{ padding: '40px', borderRadius: '12px', textAlign: 'center', opacity: 0.8 }}>
              <ProseBlock content={`### THE ARCHIVE IS AWAKENING\n\nThe documentation for **${activeSubmenu.label}** is currently being processed and curated. Please check back as the atlas expands.`} />
            </div>
          )}
        </div>

        {faqs && faqs.length > 0 && <FaqSection items={faqs} />}
      </article>

      <style jsx>{`
        .album-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 48px;
          margin-top: var(--spacing-l);
        }
        @media (min-width: 1200px) {
          .album-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .page-hero-section {
          margin-bottom: var(--spacing-l);
          width: 100%;
          position: relative;
        }
        .hero-image-container {
          width: 100%;
          aspect-ratio: 21 / 9;
          overflow: hidden;
          position: relative;
          border-radius: 4px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          margin-bottom: var(--spacing-m);
        }
        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .profile-photo-container {
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          width: 100% !important;
          margin-bottom: var(--spacing-l);
          padding-top: var(--spacing-m);
        }
        .profile-photo-ring {
          width: min(440px, 85vw);
          height: min(440px, 85vw);
          margin: 0 auto !important;
          border-radius: 50%;
          padding: 4px;
          background: linear-gradient(135deg, rgba(255, 105, 180, 0.6), rgba(123, 104, 238, 0.6), rgba(255, 105, 180, 0.3));
          box-shadow:
            0 0 40px rgba(255, 105, 180, 0.2),
            0 0 80px rgba(123, 104, 238, 0.1),
            0 20px 60px rgba(0, 0, 0, 0.5);
        }
        .profile-photo-inner {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid rgba(15, 6, 30, 0.9);
        }

        .content-page {
          /* Layout managed globally in globals.css */
        }
        .breadcrumb {
          margin-bottom: var(--spacing-l);
          opacity: 0.5;
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .breadcrumb .sep { opacity: 0.3; }
        .breadcrumb .current { color: var(--neon-pink); }

        .page-header {
          margin-bottom: var(--spacing-l);
        }
        .page-header.no-hero {
          margin-top: var(--spacing-m);
        }
        .hero-title {
          font-size: clamp(1.5rem, 4vw, 2.75rem);
          font-family: var(--font-poetic);
          text-transform: none;
          letter-spacing: 0.02em;
          margin-bottom: 8px;
          line-height: 1.1;
          color: #fff;
        }
        .hero-subtitle {
          font-size: 1rem;
          opacity: 0.5;
          max-width: 600px;
          line-height: 1.6;
          font-family: var(--font-main);
          letter-spacing: 0.01em;
        }

        .content-blocks {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-m);
        }
      `}</style>
    </motion.div>
  );
}
