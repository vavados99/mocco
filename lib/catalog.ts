import catalogData from '@/data/catalog.json';

export type Locale = 'ua' | 'ru';

export interface LocalizedString {
  ua: string;
  ru: string;
}

export interface Variant {
  id: string;
  name: LocalizedString;
  weight_g: number | null;
  portions: number | null;
  price_uah: number;
  moq: number;
  tier_pricing: { min_qty: number; discount_pct: number }[];
  suggested_retail_uah: number;
}

export interface ProductImage {
  src: string;
  alt: LocalizedString;
  primary?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  category_id: string;
  name: LocalizedString;
  tagline: LocalizedString;
  description: {
    short: LocalizedString;
    long: LocalizedString;
  };
  ingredients_hint: LocalizedString;
  allergens: string[];
  shelf_life: {
    chilled_days: number;
    frozen_days: number;
    temp_chilled: string;
    temp_frozen: string;
  };
  non_gmo: boolean;
  variants: Variant[];
  images: ProductImage[];
  tags: string[];
  popularity_score: number;
  taste_profile?: TasteProfile;
  pairings?: Pairings;
  focalPoint?: { x: number; y: number };
}

export function getFocalPoint(p: Product): { x: number; y: number } {
  return p.focalPoint ?? { x: 50, y: 65 };
}

export interface TasteProfile {
  sweet: number;
  acid: number;
  coffee: number;
  texture: number;
  richness: number;
}

export type DrinkId =
  | 'espresso'
  | 'cappuccino'
  | 'latte'
  | 'americano'
  | 'flat-white'
  | 'cold-brew'
  | 'matcha'
  | 'hot-chocolate';

export type Pairings = Record<DrinkId, number>;

export const DRINKS: { id: DrinkId; ua: string; ru: string }[] = [
  { id: 'espresso', ua: 'Еспресо', ru: 'Эспрессо' },
  { id: 'cappuccino', ua: 'Капучино', ru: 'Капучино' },
  { id: 'latte', ua: 'Лате', ru: 'Латте' },
  { id: 'americano', ua: "Американо", ru: 'Американо' },
  { id: 'flat-white', ua: 'Флет-вайт', ru: 'Флет-уайт' },
  { id: 'cold-brew', ua: 'Колд-брю', ru: 'Колд-брю' },
  { id: 'matcha', ua: 'Матча', ru: 'Матча' },
  { id: 'hot-chocolate', ua: 'Гарячий шоколад', ru: 'Горячий шоколад' },
];

export interface Category {
  id: string;
  name_ua: string;
  name_ru: string;
  order: number;
}

export interface Catalog {
  version: string;
  currency: string;
  categories: Category[];
  products: Product[];
}

const catalog = catalogData as unknown as Catalog;

export function getCatalog(): Catalog {
  return catalog;
}

export function getProducts(): Product[] {
  // Sort by category order, then by popularity desc within category
  const catOrder = new Map(catalog.categories.map((c) => [c.id, c.order]));
  return [...catalog.products].sort((a, b) => {
    const ao = catOrder.get(a.category_id) ?? 999;
    const bo = catOrder.get(b.category_id) ?? 999;
    if (ao !== bo) return ao - bo;
    return (b.popularity_score ?? 0) - (a.popularity_score ?? 0);
  });
}

export function getProduct(slug: string): Product | undefined {
  return catalog.products.find((p) => p.slug === slug || p.id === slug);
}

export function getCategory(id: string): Category | undefined {
  return catalog.categories.find((c) => c.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return catalog.products.filter((p) => p.category_id === categoryId);
}

export function tr(s: LocalizedString | undefined, locale: Locale = 'ua'): string {
  if (!s) return '';
  return s[locale] || s.ua || '';
}

export function priceWithTier(variant: Variant, qty: number): number {
  const tier = [...variant.tier_pricing]
    .reverse()
    .find((t) => qty >= t.min_qty);
  const discount = tier ? tier.discount_pct : 0;
  return variant.price_uah * (1 - discount / 100);
}

export function calcMargin(
  retailPrice: number,
  variant: Variant,
  qty: number,
): { unitCost: number; unitProfit: number; marginPct: number; totalProfit: number } {
  const unitCost = priceWithTier(variant, qty);
  const unitProfit = retailPrice - unitCost;
  const marginPct = retailPrice > 0 ? (unitProfit / retailPrice) * 100 : 0;
  const portions = variant.portions || 1;
  const totalProfit = unitProfit * qty * portions;
  return { unitCost, unitProfit, marginPct, totalProfit };
}
