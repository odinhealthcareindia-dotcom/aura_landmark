import { Container, EyebrowLabel } from '@/components/ui/container';

export function PageHeader({
  eyebrow,
  title,
  description
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-ink-100 bg-gradient-to-b from-ink-50/60 to-background pt-10 pb-16">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow && <EyebrowLabel>{eyebrow}</EyebrowLabel>}
          <h1 className="mt-3 font-serif text-4xl leading-tight text-ink-900 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mx-auto mt-5 max-w-2xl text-base text-ink-500 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
