import { cn } from '@/lib/cn';

export function GlassCard({
  className,
  children,
  ...rest
}: {
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-card border border-line/60 bg-surface/40 backdrop-blur-xl shadow-sm p-5',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
