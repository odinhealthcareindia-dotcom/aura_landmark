import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container, Section } from '@/components/ui/container';

export default function NotFound() {
  return (
    <Section>
      <Container className="max-w-2xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-sage-600">
          Error 404
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-ink-900 sm:text-6xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base text-ink-500">
          The page you&apos;re looking for may have moved, been renamed, or
          isn&apos;t available right now.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="dark" showArrow>
            Back to home
          </Button>
          <Link
            href="/contact"
            className="inline-flex items-center text-sm font-medium text-ink-700 hover:text-ink-900"
          >
            Contact our team →
          </Link>
        </div>
      </Container>
    </Section>
  );
}
