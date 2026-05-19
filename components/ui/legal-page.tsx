import { Container, Section } from '@/components/ui/container';

export function LegalPage({
  title,
  updated,
  children
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <Section>
      <Container className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-sage-600">
          Legal
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-ink-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-ink-500">Last updated: {updated}</p>

        <div className="prose prose-base mt-10 max-w-none text-ink-700 prose-headings:font-serif prose-headings:text-ink-900 prose-a:text-sage-700 prose-a:no-underline hover:prose-a:underline prose-strong:text-ink-800">
          {children}
        </div>
      </Container>
    </Section>
  );
}
