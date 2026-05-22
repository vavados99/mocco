import { ImageResponse } from 'next/og';
import { getProducts } from '@/lib/catalog';

export const runtime = 'edge';
export const alt = 'Mocco Desserts product';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export async function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://site-seven-mocha-17.vercel.app';

function absolute(path: string) {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export default async function Image({ params }: { params: { slug: string } }) {
  const product = getProducts().find((p) => p.slug === params.slug);

  if (!product) {
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#F9F8F6',
            color: '#1A1411',
            fontSize: 72,
          }}
        >
          MOCCO
        </div>
      ),
      size,
    );
  }

  const variant = product.variants[0];
  const productImg = product.images?.[0]?.src ? absolute(product.images[0].src) : null;
  const price = variant ? `${variant.price_uah} ₴` : '';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: '#F9F8F6',
          color: '#1A1411',
          padding: 64,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ position: 'absolute', top: 56, left: 64, fontSize: 56, fontWeight: 600, letterSpacing: -1, display: 'flex' }}>
          MOCCO
        </div>
        <div style={{ position: 'absolute', top: 64, right: 64, padding: '12px 24px', borderRadius: 999, background: '#1A1411', color: '#F9F8F6', fontSize: 22, letterSpacing: 2, display: 'flex' }}>
          MOCCO · ХАРКІВ
        </div>
        {productImg && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 520,
              height: 380,
              display: 'flex',
              overflow: 'hidden',
              borderRadius: 24,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={productImg} alt={product.name.ua} width={520} height={380} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
          </div>
        )}
        <div style={{ position: 'absolute', bottom: 140, left: 64, right: 64, fontSize: 40, color: '#1A1411', display: 'flex', maxWidth: 900 }}>
          {product.name.ua}
        </div>
        <div style={{ position: 'absolute', bottom: 56, right: 64, fontSize: 48, color: '#D4521E', display: 'flex' }}>
          {price}
        </div>
      </div>
    ),
    size,
  );
}
