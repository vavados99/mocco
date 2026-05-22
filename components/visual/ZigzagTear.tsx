import { cn } from '@/lib/cn';

interface Props {
  fill?: string;
  position?: 'top' | 'bottom';
  className?: string;
  teeth?: number;
}

/**
 * Zig-zag tear SVG for paper-receipt edges. Renders an absolutely positioned
 * row of triangular teeth on the requested edge. Place inside a relative parent.
 */
export function ZigzagTear({ fill = '#F2EBDD', position = 'top', className, teeth = 32 }: Props) {
  const points: string[] = [];
  for (let i = 0; i <= teeth; i++) {
    const x = (i / teeth) * 100;
    const y = i % 2 === 0 ? 100 : 0;
    points.push(`${x},${y}`);
  }
  const polygon =
    position === 'top'
      ? `0,100 ${points.join(' ')} 100,100`
      : `0,0 ${points.join(' ')} 100,0`;

  return (
    <svg
      aria-hidden
      preserveAspectRatio="none"
      viewBox="0 0 100 10"
      className={cn(
        'absolute left-0 right-0 w-full h-3 block',
        position === 'top' ? 'top-0' : 'bottom-0 rotate-180',
        className,
      )}
      style={{ pointerEvents: 'none' }}
    >
      <polygon points={polygon} fill={fill} />
    </svg>
  );
}
