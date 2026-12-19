'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { GalleryItem } from '@/lib/mockContent';
import { formatArtworkAlt } from '@/lib/seo';
import SlideshowPanel from './SlideshowPanel';

interface MediaGridProps {
  items: (string | GalleryItem)[];
  columns?: number;
}

export default function MediaGrid({ items, columns = 4 }: MediaGridProps) {
  const [slideshowOpen, setSlideshowOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Normalize items to GalleryItem objects for the SlideshowPanel
  const galleryItems: GalleryItem[] = items.map((item, idx) => {
    if (typeof item === 'string') {
      return {
        id: `img-${idx}`,
        url: item,
        title: 'Untitled',
        year: '',
        medium: '',
        description: ''
      };
    }
    return item;
  });

  const openSlideshow = (index: number) => {
    setActiveIndex(index);
    setSlideshowOpen(true);
  };

  return (
    <>
      <div className={`media-grid cols-${columns}`}>
        {galleryItems.map((item, index) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0.95, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: Math.min(index * 0.04, 0.4),
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{
              y: -10,
              scale: 1.02,
              borderColor: 'rgba(255, 105, 180, 0.8)',
              boxShadow: `
                0 32px 80px rgba(0, 0, 0, 0.9),
                0 0 0 1px rgba(255, 255, 255, 0.25) inset,
                0 0 50px rgba(255, 105, 180, 0.3) inset
              `,
            }}
            onClick={() => openSlideshow(index)}
            role="button"
            tabIndex={0}
            aria-label={`Inspect work: ${item.title || `Gallery item ${index + 1}`}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openSlideshow(index);
              }
            }}
            className="grid-item"
            style={{
              margin: 0,
              background: 'rgba(15, 6, 30, 0.85)',
              backdropFilter: 'blur(32px) saturate(250%)',
              WebkitBackdropFilter: 'blur(32px) saturate(250%)',
              border: '1px solid rgba(255, 105, 180, 0.4)',
              borderRadius: '16px',
              padding: '16px',
              cursor: 'pointer',
              boxShadow: `
                0 24px 48px rgba(0, 0, 0, 0.8),
                0 0 0 1px rgba(255, 255, 255, 0.15) inset,
                0 0 30px rgba(255, 105, 180, 0.2) inset
              `,
            }}
          >
            <div className="image-container">
              <Image
                src={item.url}
                alt={formatArtworkAlt(item)}
                fill
                priority={index < 4}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="grid-image"
                style={{ objectFit: 'cover' }}
              />
              <figcaption className="item-overlay">
                <div className="item-info">
                  <span className="item-title text-[10px] uppercase tracking-widest">{item.title}</span>
                  {item.year && <span className="item-year text-[9px] opacity-60">{item.year}</span>}
                  {(item.medium || item.size || item.description) && (
                    <span className="sr-only">
                      {[item.medium, item.size, item.description].filter(Boolean).join('. ')}
                    </span>
                  )}
                </div>
              </figcaption>
            </div>
          </motion.figure>
        ))}
      </div>

      <SlideshowPanel 
        items={galleryItems}
        initialIndex={activeIndex}
        isOpen={slideshowOpen}
        onClose={() => setSlideshowOpen(false)}
      />

      <style jsx>{`
        .media-grid {
          display: grid;
          gap: 24px;
          margin-bottom: var(--spacing-xl);
        }
        .cols-4 {
          grid-template-columns: repeat(4, 1fr);
        }
        .cols-3 {
          grid-template-columns: repeat(3, 1fr);
        }
        .cols-2 {
          grid-template-columns: repeat(2, 1fr);
        }
        
        .image-container {
          width: 100%;
          aspect-ratio: 1;
          position: relative;
          overflow: hidden;
          border-radius: 8px;
          background: #000;
        }

        .grid-image {
          object-fit: cover;
          opacity: 0.9;
          transition: opacity 0.4s ease;
        }

        .item-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(15, 6, 30, 0.9) 0%, transparent 40%);
          opacity: 0;
          transition: opacity 0.4s ease;
          display: flex;
          align-items: flex-end;
          padding: 12px;
        }

        .grid-item:hover .item-overlay {
          opacity: 1;
        }

        .item-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .item-title {
          color: var(--white);
          font-weight: 600;
        }

        @media (max-width: 1200px) {
          .media-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 900px) {
          .media-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 500px) {
          .media-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
