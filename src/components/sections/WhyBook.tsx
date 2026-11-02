import { home } from 'content/home'
import Container from 'components/ui/Container'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function WhyBook() {
  return (
    <Section tone="cream" id="waarom" ariaLabel="Waarom dit boek">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={home.why.eyebrow}
              title={home.why.title}
              titleClassName="max-w-xl"
            />
            <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed text-ink-700">
              {home.why.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rotate-2 rounded-[2.5rem] bg-coral-100/70"
            />
            <div className="relative rounded-3xl border border-coral-200 bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral-700">
                {home.why.wisseltoets.label}
              </p>
              <blockquote className="mt-4 font-display text-2xl leading-snug text-ink-900 sm:text-3xl">
                “{home.why.wisseltoets.text}”
              </blockquote>
              <p className="mt-5 text-sm leading-relaxed text-ink-500">
                De overgang is de plek tussen twee onderdelen. De wissel is het
                werk dat daar gebeurt: ontvangen, toevoegen en bruikbaar
                doorgeven.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
