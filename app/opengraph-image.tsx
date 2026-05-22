import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Mocco Desserts — кондитерська майстерня для кав\'ярень Харкова';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0F0805',
          fontFamily: 'Georgia, serif',
          position: 'relative',
        }}
      >
        {/* Subtle gold hairline divider middle */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '15%',
            right: '15%',
            height: 1,
            background:
              'linear-gradient(90deg, rgba(196,154,108,0) 0%, rgba(196,154,108,0.45) 50%, rgba(196,154,108,0) 100%)',
          }}
        />

        {/* Mocco mark — gold-caramel circle with M */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 9999,
            background: '#C49A6C',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 36,
            boxShadow: '0 4px 24px rgba(196,154,108,0.25)',
          }}
        >
          <span
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 44,
              fontWeight: 700,
              color: '#0F0805',
              lineHeight: 1,
            }}
          >
            M
          </span>
        </div>

        {/* Wordmark */}
        <div
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 64,
            fontWeight: 700,
            color: '#F5EBDD',
            letterSpacing: 4,
            marginBottom: 20,
            textTransform: 'uppercase',
          }}
        >
          MOCCO DESSERTS
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: 'Georgia, serif',
            fontStyle: 'italic',
            fontSize: 32,
            color: '#C49A6C',
            textAlign: 'center',
            maxWidth: 900,
          }}
        >
          Десерти, на яких заробляє ваша вітрина.
        </div>

        {/* Bottom-left: MAISON · KYIV */}
        <div
          style={{
            position: 'absolute',
            bottom: 48,
            left: 64,
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            letterSpacing: 4,
            color: '#6B564A',
            textTransform: 'uppercase',
          }}
        >
          КОНДИТЕРСЬКА МАЙСТЕРНЯ · ХАРКІВ
        </div>

        {/* Bottom-right: MOCCO.COM.UA */}
        <div
          style={{
            position: 'absolute',
            bottom: 48,
            right: 64,
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            letterSpacing: 4,
            color: '#6B564A',
            textTransform: 'uppercase',
          }}
        >
          MOCCO.COM.UA
        </div>
      </div>
    ),
    { ...size },
  );
}
