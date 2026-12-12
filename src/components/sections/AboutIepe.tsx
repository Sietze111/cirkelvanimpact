import { Link } from 'react-router-dom'
import { about } from 'content/about'
import { home } from 'content/home'
import { asset } from 'lib/asset'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import Section from 'components/ui/Section'

export default function AboutIepe() {
  return (
    <Section tone="white" ariaLabel="Over Iepe">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rotate-3 rounded-[2.5rem] bg-cream-200"
            />
            <img
              src={asset(about.image)}
              alt={about.imageAlt}
              width={800}
              height={1000}
              className="relative aspect-[4/5] w-full rounded-4xl object-cover shadow-soft"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div>
            <Eyebrow>{home.about.eyebrow}</Eyebrow>
            <h2 className="mt-3 text-3xl leading-[1.08] sm:text-4xl">
              {home.about.title}
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-ink-700">
              {home.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link
              to={home.about.cta.to}
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
            >
              {home.about.cta.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  )
}
