import { ImageResponse } from '@vercel/og';

export const config = { runtime: 'edge' };

// Social share preview image for legalhalplaw.com (1200x630).
const h = (type, style, children) => ({ type, props: { style, children } });

// Inline SVG logo (gold "LH" mark) — no remote fetch needed.
const LOGO_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="21 72 47 64"><g fill="#F2B13E"><rect x="21" y="72" width="6" height="64"/><rect x="61.5" y="72" width="6.5" height="64"/><rect x="21" y="101" width="47" height="6"/><rect x="21" y="130" width="35" height="6"/></g></svg>'
  );

const FONT_BASE = 'https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-';
const loadFont = (weight) =>
  fetch(`${FONT_BASE}${weight}-normal.woff`).then((r) => r.arrayBuffer());

export default async function handler() {
  const [semi, heavy] = await Promise.all([loadFont(600), loadFont(800)]);
  return new ImageResponse(
    h(
      'div',
      {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '90px 90px',
        color: '#ffffff',
        fontFamily: 'Inter',
        backgroundImage:
          'linear-gradient(135deg, #0a0f1d 0%, #131c30 50%, #0a0f1d 100%)',
      },
      [
        // Gold accent bar at top
        h('div', {
          display: 'flex',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: '#F2B13E',
        }),
        // Logo mark
        {
          type: 'img',
          props: { src: LOGO_SVG, width: 48, height: 64 },
        },
        // Brand name
        h(
          'div',
          {
            display: 'flex',
            marginTop: 28,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: 6,
            color: '#F2B13E',
          },
          'LEGAL HALP'
        ),
        // Headline
        h(
          'div',
          {
            display: 'flex',
            flexDirection: 'column',
            marginTop: 48,
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -2,
          },
          [
            h('div', { display: 'flex' }, 'Outside General Counsel.'),
            h(
              'div',
              { display: 'flex', color: '#60a5fa' },
              'On a Fixed Monthly Fee.'
            ),
          ]
        ),
        // Tagline
        h(
          'div',
          {
            display: 'flex',
            marginTop: 28,
            fontSize: 24,
            fontWeight: 600,
            color: '#94a3b8',
          },
          'No hourly billing. Month-to-month.'
        ),
      ]
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Inter', data: semi, weight: 600, style: 'normal' },
        { name: 'Inter', data: heavy, weight: 800, style: 'normal' },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=86400' },
    }
  );
}