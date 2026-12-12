import { Link } from 'react-router-dom'
import { home } from 'content/home'
import Container from 'components/ui/Container'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function Benefits() {
  return (
    <Section tone="cream" ariaLabel="Wat brengt het boek je?">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <SectionHeading title={home.benefits.title} />

          <div>
            <p className="text-lg leading-relaxed text-ink-700">
              {home.benefits.lead}
            </p>
            <ul className="mt-5 space-y-4">
              {home.benefits.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-lg leading-relaxed text-ink-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-2 shrink-0 rounded-full bg-coral-500"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to={home.benefits.cta.to}
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
            >
              {home.benefits.cta.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  )
}
