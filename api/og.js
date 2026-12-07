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
        padding: '72px 80px',
        color: '#ffffff',
        fontFamily: 'Inter',
        backgroundImage:
          'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
        borderBottom: '6px solid #F2B13E',
      },
      [
        // Top row: logo mark + esq badge
        h(
          'div',
          {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          },
          [
            // Logo mark
            h(
              'div',
              {
                display: 'flex',
                alignItems: 'center',
              },
              [
                { type: 'img', props: { src: LOGO_SVG, width: 44, height: 58 } },
                h(
                  'div',
                  {
                    display: 'flex',
                    flexDirection: 'column',
                    marginLeft: 16,
                  },
                  [
                    h(
                      'div',
                      {
                        display: 'flex',
                        fontSize: 26,
                        fontWeight: 800,
                        letterSpacing: 1,
                        color: '#F2B13E',
                      },
                      'LEGAL HALP'
                    ),
                    h(
                      'div',
                      {
                        display: 'flex',
                        fontSize: 14,
                        fontWeight: 600,
                        color: '#94a3b8',
                        letterSpacing: 2,
                        marginTop: 2,
                      },
                      'Outside General Counsel'
                    ),
                  ]
                ),
              ]
            ),
            // Esq badge
            h(
              'div',
              {
                display: 'flex',
                border: '1px solid rgba(255,255,255,0.18)',
                background: 'rgba(255,255,255,0.06)',
                color: '#cbd5e1',
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 3,
                padding: '10px 24px',
                borderRadius: 999,
              },
              'JOSHUA HALPERN, ESQ.'
            ),
          ]
        ),
        // Headline
        h(
          'div',
          {
            display: 'flex',
            flexDirection: 'column',
            marginTop: 56,
            fontSize: 76,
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
        // Bottom feature pills
        h(
          'div',
          {
            display: 'flex',
            marginTop: 'auto',
          },
          [
            h(
              'div',
              {
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 999,
                padding: '14px 28px',
                fontSize: 20,
                fontWeight: 600,
                color: '#e2e8f0',
                marginRight: 14,
                whiteSpace: 'nowrap',
              },
              [
                h('div', {
                  display: 'flex',
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: '#60a5fa',
                  marginRight: 12,
                }),
                'Big-Firm M&A Experience',
              ]
            ),
            h(
              'div',
              {
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 999,
                padding: '14px 28px',
                fontSize: 20,
                fontWeight: 600,
                color: '#e2e8f0',
                whiteSpace: 'nowrap',
              },
              [
                h('div', {
                  display: 'flex',
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: '#F2B13E',
                  marginRight: 12,
                }),
                'No Hourly Billing',
              ]
            ),
          ]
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