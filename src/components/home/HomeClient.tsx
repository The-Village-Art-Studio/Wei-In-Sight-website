'use client';

import { motion, AnimatePresence } from 'framer-motion';
import BodyScene from '@/components/home/BodyScene';
import { useHomepageState } from '@/context/HomepageContext';

export default function HomeClient() {
  const { isFocused, selectedSection } = useHomepageState();

  return (
    <div className="home-wrapper">
      <div className={`home-layout ${isFocused ? 'focused' : ''}`}>
        <div className="scene-area">
          <BodyScene />
        </div>

        {/* Repositioned Intro Manifesto */}
        <AnimatePresence>
          {!selectedSection && (
            <motion.div
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="stage-intro glass"
            >
              <p className="text-small" style={{ margin: 0 }}>
                A multidisciplinary artist building worlds through <br />
                image, sound, craft, poetry, and memory.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle atmospheric overlays */}
        <div className="vignette" />
        <div className="grain" />
      </div>

      <style jsx global>{`
        .home-wrapper {
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background: var(--midnight);
          position: relative;
        }

        .stage-intro {
          position: absolute !important;
          max-width: fit-content !important;
          top: 160px;
          left: 80px;
          z-index: 100 !important;
          pointer-events: none !important;
          line-height: 1.6 !important;
          letter-spacing: 0.05em !important;
          padding: 24px 32px !important;
          border-radius: 16px !important;
          color: rgba(255, 255, 255, 0.95) !important;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6) !important;
          background: rgba(15, 6, 30, 0.8) !important;
          border: 1px solid rgba(255, 105, 180, 0.4) !important;
          backdrop-filter: blur(32px) saturate(200%) !important;
          -webkit-backdrop-filter: blur(32px) saturate(200%) !important;
          transition: all 0.5s ease;
        }

        .home-layout {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .home-layout.focused {
          transform: scale(1.02);
        }

        .scene-area {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .vignette {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, transparent 20%, var(--midnight) 100%);
          pointer-events: none;
          z-index: 2;
          opacity: 0.6;
        }

        .grain {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
          opacity: 0.03;
          pointer-events: none;
          z-index: 3;
        }

        @media (max-width: 768px) {
          .home-layout.focused {
            transform: none;
          }

          .stage-intro {
            top: 320px !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            width: calc(100% - 48px) !important;
            max-width: 400px !important;
            text-align: center !important;
            padding: 20px 24px !important;
          }

          .stage-intro p br {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
