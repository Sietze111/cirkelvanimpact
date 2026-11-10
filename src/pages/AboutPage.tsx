import { Link } from 'react-router-dom'
import { about } from 'content/about'
import { seo } from 'content/seo'
import { personSchema } from 'lib/schema'
import { asset } from 'lib/asset'
import Seo from 'components/seo/Seo'
import JsonLd from 'components/seo/JsonLd'
import SessionsBlock from 'components/sections/SessionsBlock'
import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import Figure from 'components/ui/Figure'
import PageHero from 'components/ui/PageHero'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function AboutPage() {
  return (
    <>
      <Seo {...seo.about} />
      <JsonLd data={personSchema()} />

      <PageHero eyebrow={about.eyebrow} title={about.title} intro={about.intro}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button to={about.cta.primary.to}>{about.cta.primary.label}</Button>
          <Link
            to={about.cta.secondary.to}
            className="inline-flex min-h-11 items-center text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
          >
            {about.cta.secondary.label}
          </Link>
        </div>
      </PageHero>

      <Section tone="white" ariaLabel="Bijna veertig jaar praktijk">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rotate-3 rounded-[2.5rem] bg-cream-200"
              />
              <Figure
                src={asset(about.image)}
                alt={about.imageAlt}
                ratio="4 / 5"
                className="relative rounded-4xl shadow-soft"
              />
            </div>

            <div>
              <SectionHeading
                eyebrow={about.practice.eyebrow}
                title={about.practice.title}
              />
              <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-700">
                {about.practice.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="Hoe de Cirkel ontstond">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <SectionHeading
              eyebrow={about.origin.eyebrow}
              title={about.origin.title}
            />
            <div>
              <div className="space-y-5 text-lg leading-relaxed text-ink-700">
                {about.origin.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <blockquote className="mt-8 border-l-2 border-coral-500 pl-5">
                <p className="font-display text-2xl leading-snug text-ink-900 sm:text-3xl">
                  {about.origin.accent}
                </p>
              </blockquote>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" ariaLabel="Waar ik in geloof">
        <Container>
          <SectionHeading
            eyebrow={about.beliefs.eyebrow}
            title={about.beliefs.title}
            align="center"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {about.beliefs.items.map((item, index) => (
              <article
                key={item.title}
                className="rounded-3xl border border-ink-900/10 bg-cream-50 p-6 sm:p-7"
              >
                <p className="font-display text-3xl text-coral-700">
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-600">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="Waarom ik dit boek schreef">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-700">
              {about.whyBook.eyebrow}
            </h2>
            <blockquote className="mt-4">
              <p className="font-display text-3xl leading-[1.15] text-ink-900 sm:text-4xl lg:text-5xl">
                “{about.whyBook.quote}”
              </p>
            </blockquote>
          </div>
        </Container>
      </Section>

      <SessionsBlock
        eyebrow={about.sessions.eyebrow}
        title={about.sessions.title}
        body={about.sessions.body}
        primary={about.sessions.primary}
        secondary={about.sessions.secondary}
        tone="white"
      />
    </>
  )
}
