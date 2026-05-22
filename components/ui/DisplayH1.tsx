import { cn } from '@/lib/cn';

export function DisplayH1({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={cn(
        'font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] tracking-[-0.02em] text-ink',
        className,
      )}
      style={{ fontWeight: 500 }}
    >
      {children}
    </h1>
  );
}
