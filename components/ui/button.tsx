'use client';
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-body font-semibold transition-all duration-150 ease-glaze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary: 'bg-accent-caramel text-mocha font-bold hover:bg-accent-caramel-dark shadow-sm',
        secondary: 'bg-surface text-ink border border-line hover:border-accent-caramel hover:text-accent-caramel shadow-sm',
        ghost: 'bg-transparent text-ink hover:text-accent-caramel',
        dark: 'bg-mocha text-cream hover:bg-mocha/90',
      },
      size: {
        sm: 'h-9 px-4 text-14 rounded-input',
        md: 'h-11 px-5 text-16 rounded-input',
        lg: 'h-14 px-7 text-18 rounded-input',
        pill: 'h-10 px-5 text-14 rounded-pill',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);
Button.displayName = 'Button';

export { buttonVariants };
