import { home } from 'content/home'
import Container from 'components/ui/Container'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function DoubleImpact() {
  return (
    <Section tone="white" ariaLabel="Dubbele impact">
      <Container>
        <SectionHeading
          eyebrow={home.impact.eyebrow}
          title={home.impact.title}
          align="center"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {home.impact.cards.map((card) => (
            <article
              key={card.number}
              className="rounded-3xl border border-ink-900/10 bg-cream-50 p-6 sm:p-8"
            >
              <p className="font-display text-3xl text-coral-700">
                {card.number}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-ink-900">
                {card.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink-500">
                {card.body}
              </p>
            </article>
          ))}
        </div>

        <blockquote className="mx-auto mt-10 max-w-3xl border-l-2 border-coral-500 pl-5 sm:pl-6">
          <p className="font-display text-2xl leading-snug text-ink-900 sm:text-3xl">
            {home.impact.quote}
          </p>
        </blockquote>
      </Container>
    </Section>
  )
}
