import { Link } from 'react-router-dom'
import { home } from 'content/home'
import Container from 'components/ui/Container'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function PracticalUse() {
  return (
    <Section tone="cream" ariaLabel="Praktisch gebruik">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
          <div>
            <SectionHeading
              eyebrow={home.practical.eyebrow}
              title={home.practical.title}
            />
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-500">
              {home.practical.body}
            </p>
            <Link
              to={home.practical.link.to}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
            >
              {home.practical.link.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <ol className="space-y-4">
            {home.practical.steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl border border-ink-900/10 bg-white p-5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-coral-100 font-display text-lg text-coral-700">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-ink-500">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
