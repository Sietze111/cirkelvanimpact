import { home } from 'content/home'
import Container from 'components/ui/Container'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function ForWhom() {
  return (
    <Section tone="white" ariaLabel="Herkenning">
      <Container>
        <SectionHeading title={home.recognition.title} align="center" />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {home.recognition.situations.map((situation, index) => (
            <article
              key={situation}
              className="rounded-3xl border border-ink-900/10 bg-cream-50 p-6 sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral-700">
                Herkenning 0{index + 1}
              </p>
              <p className="mt-3 font-display text-xl leading-snug text-ink-900 sm:text-2xl">
                “{situation}”
              </p>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-lg font-medium leading-relaxed text-ink-900">
          {home.recognition.closing}
        </p>
      </Container>
    </Section>
  )
}
