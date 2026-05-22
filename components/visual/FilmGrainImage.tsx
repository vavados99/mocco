import Image, { type ImageProps } from 'next/image';
import { cn } from '@/lib/cn';

interface FilmGrainImageProps extends Omit<ImageProps, 'alt'> {
  alt: string;
  className?: string;
  wrapperClassName?: string;
  grainOpacity?: number;
}

/**
 * Image wrapped with subtle film-grain overlay for editorial feel.
 * Uses an SVG noise filter via CSS background.
 */
export function FilmGrainImage({
  alt,
  className,
  wrapperClassName,
  grainOpacity = 0.08,
  ...imgProps
}: FilmGrainImageProps) {
  return (
    <div className={cn('relative overflow-hidden', wrapperClassName)}>
      <Image alt={alt} {...imgProps} className={cn('block w-full h-full object-cover', className)} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-multiply"
        style={{
          opacity: grainOpacity,
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          backgroundSize: '160px 160px',
        }}
      />
    </div>
  );
}
