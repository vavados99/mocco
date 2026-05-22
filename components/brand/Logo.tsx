import { cn } from '@/lib/cn';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('font-display text-22 font-medium text-ink', className)}>
      Mocco<span className="text-accent">.</span>
    </span>
  );
}
