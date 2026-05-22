import { notFound } from 'next/navigation';
import { getProducts } from '@/lib/catalog';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProductView } from '@/components/catalog/ProductView';
import { productLd, breadcrumbLd } from '@/lib/jsonLd';

export async function generateStaticParams() {
  return getProducts().map((p: any) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = getProducts().find((x: any) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `${p.name.ua} — Mocco`,
    description: p.tagline?.ua ?? p.description?.short?.ua ?? '',
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProducts().find((x: any) => x.slug === params.slug);
  if (!p) return notFound();
  const related = getProducts()
    .filter((x: any) => x.category_id === p.category_id && x.id !== p.id)
    .slice(0, 4);

  const ldProduct = productLd({
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    description: { short: p.description?.short, long: p.description?.long },
    images: (p.images || []).map((img: any) => ({ src: img.src, alt: img.alt })),
    variants: p.variants.map((v: any) => ({ price_uah: v.price_uah, sku: v.id })),
  });
  const ldBreadcrumb = breadcrumbLd([
    { name: 'Головна', url: '/' },
    { name: 'Каталог', url: '/catalog' },
    { name: p.name.ua, url: `/catalog/${p.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldProduct) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldBreadcrumb) }} />
      <SiteHeader />
      <main id="main" className="bg-bg pt-28 pb-32">
        <ProductView product={p} related={related} />
      </main>
      <SiteFooter />
    </>
  );
}
