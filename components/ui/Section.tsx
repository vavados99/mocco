import { cn } from '@/lib/cn';

export function Section({
  id,
  className,
  children,
  ...rest
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section id={id} className={cn('relative w-full py-24 md:py-32', className)} {...rest}>
      {children}
    </section>
  );
}
