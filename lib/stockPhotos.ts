// Curated Unsplash stock photos with attribution.
// Use `u(id)` to compose URL with cache-friendly query params.

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export interface StockPhoto {
  src: string;
  alt: string;
  author: string;
}

export const STOCK: Record<string, StockPhoto> = {
  heroA: {
    src: u('photo-1551024506-0bccd828d307'),
    alt: 'Cheesecake editorial',
    author: 'Kobby Mendez',
  },
  heroB: {
    src: u('photo-1488477181946-6428a0291777'),
    alt: 'Red velvet',
    author: 'Brooke Lark',
  },
  manager: {
    src: u('photo-1507914464562-6ff4ac29692f'),
    alt: 'Friendly woman barista holding a glass in a warm-lit cafe',
    author: 'Brooke Cagle',
  },
  cafeOwner: {
    src: u('photo-1758887261865-a2b89c0f7ac5'),
    alt: 'Cafe owner with beard smiling indoors',
    author: 'Babak Eshaghian',
  },
  cafeInterior: {
    src: u('photo-1453614512568-c4024d13c247'),
    alt: 'Cozy coffee shop interior with bright window light',
    author: 'Nafinia Putra',
  },
  termobox: {
    src: u('photo-1739968035881-231297cbb5ec'),
    alt: 'Courier with a delivery box',
    author: 'Mika Baumeister',
  },
  nextDrop1: {
    src: u('photo-1602663491496-73f07481dbea'),
    alt: 'Editorial strawberry cake with red glaze',
    author: 'Takuya Nagaoka',
  },
  nextDrop2: {
    src: u('photo-1611293388250-580b08c4a145'),
    alt: 'Strawberry cake on a clean white surface, editorial styling',
    author: 'amirali mirhashemian',
  },
  nextDrop3: {
    src: u('photo-1629610186507-5b75c48d7d87'),
    alt: 'Plated dessert with strawberries and chocolate, close-up',
    author: 'Eve Lyn',
  },
};

/** Unique author list, useful for footer attribution. */
export const STOCK_AUTHORS: string[] = Array.from(
  new Set(Object.values(STOCK).map((s) => s.author)),
);
