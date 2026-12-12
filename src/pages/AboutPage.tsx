import { about } from 'content/about'
import { seo } from 'content/seo'
import { personSchema } from 'lib/schema'
import { asset } from 'lib/asset'
import Seo from 'components/seo/Seo'
import JsonLd from 'components/seo/JsonLd'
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

      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        intro={about.intro}
      />

      <Section tone="white" ariaLabel="Ik ben Iepe Soet">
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
                eyebrow="Ik ben Iepe Soet"
                title="Bijna veertig jaar praktijk."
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

      <Section tone="cream" ariaLabel="Van flap naar boek">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <SectionHeading
              eyebrow="Van flap naar boek"
              title="Van flap naar boek."
            />
            <div className="space-y-5 text-lg leading-relaxed text-ink-700">
              {about.origin.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" ariaLabel="Lezingen en werksessies">
        <Container>
          <div className="rounded-3xl border border-ink-900/10 bg-cream-50 p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
              <div>
                <SectionHeading
                  eyebrow={about.sessions.eyebrow}
                  title={about.sessions.title}
                />
                <div className="mt-5 max-w-xl space-y-4 text-lg leading-relaxed text-ink-700">
                  {about.sessions.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div className="lg:justify-self-end">
                <Button to={about.sessions.cta.to} size="lg">
                  {about.sessions.cta.label}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
