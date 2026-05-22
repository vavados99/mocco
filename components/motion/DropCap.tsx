import { cn } from '@/lib/cn';

interface Props {
  children: React.ReactNode;
  className?: string;
}

/**
 * Renders content with a Fraunces drop-cap first letter (used inside Hero sub).
 * Pair with rest of the paragraph as a sibling.
 */
export function DropCap({ children, className }: Props) {
  return (
    <span
      className={cn(
        'font-display text-accent text-[3.5rem] md:text-[4rem] leading-[0.9] float-left mr-2 mt-1',
        className,
      )}
      style={{ fontStyle: 'italic', fontWeight: 400 }}
    >
      {children}
    </span>
  );
}
