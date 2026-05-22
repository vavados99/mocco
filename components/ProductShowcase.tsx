'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { getProduct, getFocalPoint } from '@/lib/catalog';

interface Props {
  ids: string[];
  className?: string;
}

export function ProductShowcase({ ids, className }: Props) {
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const yOffset = useTransform(scrollY, [0, 600], [0, reduced ? 0 : -40]);
  const products = ids.map((id) => getProduct(id)).filter(Boolean) as any[];

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (reduced || products.length < 2 || !mounted) return;
    const i = setInterval(() => setActive((p) => (p + 1) % products.length), 4200);
    return () => clearInterval(i);
  }, [reduced, products.length, mounted]);

  if (products.length === 0) return null;

  return (
    <div className={className}>
      <motion.div
        style={{ y: mounted ? yOffset : 0 }}
        className="relative aspect-[4/5] w-full max-w-md mx-auto"
      >
        {products.map((p, i) => {
          const img = p.images.find((x: any) => x.primary) ?? p.images[0];
          if (!img) return null;
          const fp = getFocalPoint(p);
          return (
            <motion.div
              key={p.id}
              className="absolute inset-0 rounded-card overflow-hidden shadow-hover border border-white/10"
              initial={false}
              animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 0.97 }}
              transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <Image
                src={img.src}
                alt={img.alt?.ua ?? p.name.ua}
                fill
                priority={i === 0}
                loading={i === 0 ? 'eager' : 'lazy'}
                quality={70}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
                style={{ objectPosition: `${fp.x}% ${fp.y}%` }}
              />
            </motion.div>
          );
        })}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10" role="tablist" aria-label="Showcase">
          {products.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === active}
              aria-label={`Слайд ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-2 rounded-pill transition-all ${i === active ? 'w-8 bg-accent' : 'w-2 bg-white/40'}`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
