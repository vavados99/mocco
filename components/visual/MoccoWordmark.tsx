import { cn } from '@/lib/cn';

interface Props {
  className?: string;
  size?: number;
  italic?: boolean;
  color?: string;
  /** Marker for tests */
  testid?: string;
}

/**
 * Oversized MOCCO wordmark used as decorative background element.
 * pointer-events-none + select-none ensures no interaction blocking.
 */
export function MoccoWordmark({
  className,
  size = 480,
  italic = true,
  color = 'rgba(212, 82, 30, 0.06)',
  testid = 'hero-wordmark',
}: Props) {
  return (
    <span
      data-mocco-wordmark
      data-testid={testid}
      aria-hidden
      className={cn('pointer-events-none select-none font-display', className)}
      style={{
        fontSize: `${size}px`,
        lineHeight: 0.8,
        color,
        fontStyle: italic ? 'italic' : 'normal',
        fontWeight: 400,
        letterSpacing: '-0.04em',
        whiteSpace: 'nowrap',
      }}
    >
      MOCCO
    </span>
  );
}
