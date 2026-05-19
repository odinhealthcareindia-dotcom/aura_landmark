import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

export function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}
      {...props}
    />
  );
}

export function Section({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn('py-16 sm:py-20 lg:py-28', className)}
      {...props}
    />
  );
}

export function EyebrowLabel({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-sage-600',
        className
      )}
      {...props}
    />
  );
}
