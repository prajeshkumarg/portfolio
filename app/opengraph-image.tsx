import { ImageResponse } from 'next/og';

export const alt = 'Prajesh Kumar — software engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
/* Social share card. Palette matches the site: paper #f4f1e8, ink #1a1a17,
   indigo #3546e0. Literal values are intentional — this renders in the OG
   image runtime, which has no access to the site's CSS tokens. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f4f1e8',
          color: '#1a1a17',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              color: '#3546e0',
              fontWeight: 600,
            }}
          >
            ENGINEER · COMPILERS · SECURITY
          </div>
          <div style={{ fontSize: 108, fontWeight: 700, marginTop: 28, lineHeight: 1.05 }}>
            Prajesh Kumar
          </div>
          <div style={{ fontSize: 38, color: '#5c5848', marginTop: 20, maxWidth: 900 }}>
            Compilers, systems, and the security that holds them together.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: 28,
            color: '#8a8471',
          }}
        >
          <span>prajesh.tech</span>
          <span style={{ color: '#3546e0', fontWeight: 600 }}>Looking for a 2027 SDE role</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
