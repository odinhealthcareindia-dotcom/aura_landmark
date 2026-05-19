import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({
  className,
  light = false
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Aura Landmark home"
      className={cn('flex items-center gap-3', className)}
    >
      <span
        aria-hidden
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-md font-serif text-base font-semibold',
          light
            ? 'bg-white text-ink-800'
            : 'bg-ink-800 text-white'
        )}
      >
        AL
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-base font-semibold tracking-wide',
            light ? 'text-white' : 'text-ink-800'
          )}
        >
          AURA
        </span>
        <span
          className={cn(
            'text-[10px] font-medium uppercase tracking-[0.3em]',
            light ? 'text-white/70' : 'text-ink-500'
          )}
        >
          Landmark
        </span>
      </span>
    </Link>
  );
}
