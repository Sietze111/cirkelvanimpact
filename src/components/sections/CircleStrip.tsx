import { approach } from 'content/approach'
import { home } from 'content/home'
import { classNames } from 'utils'
import CircleRing from 'components/media/CircleRing'
import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function CircleStrip() {
  const rows = [
    ...approach.ring.steps.map((step) => ({
      name: step.name,
      question: step.question,
      axis: false
    })),
    {
      name: approach.ring.axis.name,
      question: approach.ring.axis.question,
      axis: true
    }
  ]

  return (
    <Section tone="white" ariaLabel="De Cirkel in één oogopslag">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="mx-auto w-full max-w-md">
            <CircleRing />
          </div>

          <div>
            <SectionHeading
              eyebrow="De Cirkel in één oogopslag"
              title={home.circle.title}
              intro={home.circle.intro}
            />

            <ul className="mt-7 divide-y divide-ink-900/10 border-y border-ink-900/10">
              {rows.map((row) => (
                <li
                  key={row.name}
                  className={classNames(
                    'grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4',
                    row.axis && 'rounded-xl bg-coral-50 px-3'
                  )}
                >
                  <p
                    className={classNames(
                      'text-base font-semibold',
                      row.axis ? 'text-coral-800' : 'text-ink-900'
                    )}
                  >
                    {row.name}
                    {row.axis && (
                      <span className="ml-2 text-sm font-normal text-ink-500">
                        de as
                      </span>
                    )}
                  </p>
                  <p className="text-base leading-relaxed text-ink-500">
                    {row.question}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-base leading-relaxed text-ink-700">
              {home.circle.closing}
            </p>

            <div className="mt-6">
              <Button to={home.circle.link.to} variant="secondary">
                {home.circle.link.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
