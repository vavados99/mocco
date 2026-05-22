import type { MetadataRoute } from 'next';
import { getProducts } from '@/lib/catalog';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://site-seven-mocha-17.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();
  const staticPaths = [
    '/', '/catalog', '/contacts', '/faq',
    '/quote', '/legal/terms', '/legal/privacy', '/b2b/login', '/b2b/register',
  ];
  const products = getProducts().map((p) => ({
    url: `${BASE}/catalog/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));
  return [
    ...staticPaths.map((p) => ({
      url: `${BASE}${p}`,
      lastModified: now,
      changeFrequency: p === '/' ? ('daily' as const) : ('weekly' as const),
      priority: p === '/' ? 1.0 : 0.6,
    })),
    ...products,
  ];
}
