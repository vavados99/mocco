import type { MetadataRoute } from 'next';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://site-seven-mocha-17.vercel.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/b2b/dashboard', '/b2b/orders', '/b2b/saved-carts', '/b2b/profile'] },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
