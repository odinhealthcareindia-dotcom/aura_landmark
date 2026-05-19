import * as React from 'react';
import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2',
  {
    variants: {
      variant: {
        primary:
          'bg-sage-500 text-white hover:bg-sage-600 shadow-sm hover:shadow-md',
        dark:
          'bg-ink-800 text-white hover:bg-ink-700 shadow-sm hover:shadow-md',
        outline:
          'border border-ink-200 text-ink-700 hover:border-ink-700 hover:bg-ink-50',
        ghost: 'text-ink-700 hover:bg-ink-50',
        gold:
          'bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 text-ink-900 hover:opacity-90 shadow-sm'
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-sm',
        lg: 'h-12 px-8 text-base'
      }
    },
    defaultVariants: { variant: 'primary', size: 'md' }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  showArrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, href, showArrow, children, ...props },
    ref
  ) => {
    const content = (
      <>
        {children}
        {showArrow && (
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </>
    );

    const classes = cn(
      buttonVariants({ variant, size }),
      showArrow && 'group',
      className
    );

    if (href) {
      return (
        <Link href={href} className={classes}>
          {content}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {content}
      </button>
    );
  }
);
Button.displayName = 'Button';
