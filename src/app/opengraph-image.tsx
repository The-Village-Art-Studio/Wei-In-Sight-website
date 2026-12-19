import { ImageResponse } from 'next/og';

export const alt = 'WEI IN SIGHT — Jacky Ho | Toronto Multidisciplinary Artist';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          background:
            'radial-gradient(circle at 80% 30%, #2a0636 0%, #0d0418 45%, #050505 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '2px',
              background: '#ff69b4',
            }}
          />
          <span
            style={{
              fontSize: '18px',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#ff69b4',
            }}
          >
            Toronto Multidisciplinary Artist
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '84px',
              fontWeight: 300,
              letterSpacing: '0.16em',
              lineHeight: 1.05,
              color: '#ffffff',
            }}
          >
            WEI IN SIGHT
          </div>
          <div
            style={{
              fontSize: '30px',
              fontWeight: 300,
              letterSpacing: '0.06em',
              color: 'rgba(255,255,255,0.78)',
            }}
          >
            The Creative Atlas of Jacky Ho
          </div>
          <div
            style={{
              fontSize: '20px',
              color: 'rgba(255,255,255,0.55)',
              maxWidth: '900px',
              lineHeight: 1.5,
              marginTop: '8px',
            }}
          >
            Painting · Sculpture · Photography · Digital Art · Music · Watchmaking · Fashion · Poetry · Fiction
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,105,180,0.3)',
            paddingTop: '24px',
            fontSize: '18px',
            letterSpacing: '0.14em',
            color: 'rgba(255,255,255,0.5)',
            textTransform: 'uppercase',
          }}
        >
          <span>Artist · Maker · Storyteller</span>
          <span style={{ color: '#ff69b4' }}>weiinsight.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
