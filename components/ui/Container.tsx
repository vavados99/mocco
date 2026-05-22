import { cn } from '@/lib/cn';

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn('mx-auto max-w-7xl px-6', className)}>{children}</div>;
}
