// JSON-LD schema builders for Mocco Desserts.
// All builders return plain JS objects — caller is responsible for JSON.stringify.

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://site-seven-mocha-17.vercel.app';

/** Resolve a possibly-relative URL to an absolute URL on the site origin. */
export function absoluteUrl(path: string): string {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function localBusinessLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BakeryStore',
    name: 'Mocco Desserts',
    description: "Кондитерська майстерня для кав'ярень Харкова та області",
    telephone: '+380505023795',
    email: 'bakery24.ua@gmail.com',
    url: SITE_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'пров. Ярмарковий (Спартаківський), 3',
      addressLocality: 'Харків',
      addressRegion: 'Харківська область',
      addressCountry: 'UA',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    areaServed: { '@type': 'Place', name: 'Харків та Харківська область' },
    priceRange: '₴₴',
    image: absoluteUrl('/og-default.png'),
    sameAs: [] as string[],
  };
}

export type FaqItem = { q: string; a: string };

export function faqPageLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

type Localized = { ua: string; ru?: string; [lang: string]: any };

export interface ProductVariant {
  price_uah: number;
  sku?: string;
}

export interface ProductImage {
  src: string;
  alt?: string | Localized;
}

export interface ProductLike {
  slug: string;
  name: Localized;
  tagline?: Localized;
  description?: { short?: Localized; long?: Localized };
  images: ProductImage[];
  variants: ProductVariant[];
  inStock?: boolean;
}

export function productLd(product: ProductLike) {
  const productUrl = absoluteUrl(`/catalog/${product.slug}`);
  const image = product.images?.[0]?.src
    ? absoluteUrl(product.images[0].src)
    : absoluteUrl('/og-default.png');
  const description =
    product.tagline?.ua ||
    product.description?.short?.ua ||
    product.name.ua;
  const variant = product.variants?.[0];
  const availability =
    product.inStock === false
      ? 'https://schema.org/OutOfStock'
      : 'https://schema.org/InStock';

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name.ua,
    image,
    description,
    brand: { '@type': 'Brand', name: 'Mocco Desserts' },
    ...(variant && {
      offers: {
        '@type': 'Offer',
        price: String(variant.price_uah),
        priceCurrency: 'UAH',
        availability,
        url: productUrl,
        seller: { '@type': 'Organization', name: 'Mocco Desserts' },
      },
    }),
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}
