import { home } from 'content/home'
import Container from 'components/ui/Container'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function ForWhom() {
  return (
    <Section tone="white" ariaLabel="Herkenning">
      <Container>
        <SectionHeading
          eyebrow={home.forWhom.eyebrow}
          title={home.forWhom.title}
          align="center"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {home.forWhom.rows.map((row, index) => (
            <article
              key={row.recognise}
              className="rounded-3xl border border-ink-900/10 bg-cream-50 p-6 sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral-700">
                Herkenning 0{index + 1}
              </p>
              <p className="mt-3 font-display text-xl leading-snug text-ink-900 sm:text-2xl">
                “{row.recognise}”
              </p>
              <div className="mt-5 border-t border-ink-900/10 pt-4">
                <p className="text-base font-medium text-ink-500">Wat helpt</p>
                <p className="mt-1 text-base leading-relaxed text-ink-700">
                  {row.helps}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-9 max-w-2xl text-center text-base leading-relaxed text-ink-500">
          {home.forWhom.closing}
        </p>
      </Container>
    </Section>
  )
}
