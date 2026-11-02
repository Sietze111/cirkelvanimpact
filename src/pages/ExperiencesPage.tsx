import { experiences } from 'content/experiences'
import { seo } from 'content/seo'
import { site } from 'content/site'
import ExperienceForm from 'components/forms/ExperienceForm'
import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import PageHero from 'components/ui/PageHero'
import Section from 'components/ui/Section'
import Seo from 'components/seo/Seo'

export default function ExperiencesPage() {
  return (
    <>
      <Seo {...seo.experiences} />

      <PageHero
        eyebrow={experiences.eyebrow}
        title={experiences.title}
        intro={experiences.intro[0]}
      />

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <h2 className="text-2xl">{experiences.form.title}</h2>
              <p className="mt-2 text-sm text-ink-500">
                {experiences.form.requiredNote}
              </p>
              <div className="mt-6">
                <ExperienceForm />
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-3xl border border-ink-900/10 bg-cream-50 p-6">
                <p className="font-display text-2xl leading-snug text-ink-900">
                  {experiences.intro[1]}
                </p>
              </div>

              <div className="rounded-3xl border border-ink-900/10 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral-700">
                  Direct
                </p>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(
                    experiences.mailSubject
                  )}`}
                  className="mt-2 block break-words font-display text-xl text-ink-900 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
                >
                  {site.email}
                </a>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {experiences.directMail} Je hoort{' '}
                  {site.responseTime.toLowerCase()}
                </p>
              </div>

              <div className="rounded-3xl border border-ink-900/10 bg-white p-6">
                <p className="text-sm font-medium text-ink-900">
                  Nog niet gelezen?
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-500">
                  De Cirkel en de impactloop staan ook op de site. Het boek gaat
                  verder waar de site ophoudt.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button to="/de-cirkel" size="sm" variant="secondary">
                    Bekijk de Cirkel
                  </Button>
                  <Button to="/het-boek" size="sm">
                    Bekijk het boek
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  )
}
