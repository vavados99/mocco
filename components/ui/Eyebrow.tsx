import { cn } from '@/lib/cn';

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2 text-12 uppercase tracking-[0.2em] text-accent font-semibold',
        className,
      )}
    >
      <span aria-hidden className="inline-block h-px w-6 bg-accent-2" />
      {children}
    </p>
  );
}
