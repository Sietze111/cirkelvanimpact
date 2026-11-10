import { Link } from 'react-router-dom'
import { home } from 'content/home'
import HourglassDiagram from 'components/media/HourglassDiagram'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import Section from 'components/ui/Section'

export default function CoreInsight() {
  return (
    <Section tone="cream" ariaLabel="Kerninzicht">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Eyebrow>{home.insight.eyebrow}</Eyebrow>
            <h2 className="mt-3 max-w-2xl text-3xl leading-[1.08] sm:text-4xl lg:text-5xl">
              {home.insight.title}
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-ink-700">
              {home.insight.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link
              to={home.insight.link.to}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
            >
              {home.insight.link.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="space-y-5">
            <div className="mx-auto w-full max-w-md">
              <HourglassDiagram />
            </div>
            <div className="rounded-3xl border border-coral-200 bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral-700">
                {home.insight.wisseltoets.label}
              </p>
              <blockquote className="mt-3 font-display text-2xl leading-snug text-ink-900">
                “{home.insight.wisseltoets.text}”
              </blockquote>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
