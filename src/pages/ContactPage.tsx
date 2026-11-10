import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { contact } from 'content/contact'
import { seo } from 'content/seo'
import { site } from 'content/site'
import { track } from 'lib/analytics'
import ContactForm from 'components/forms/ContactForm'
import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import PageHero from 'components/ui/PageHero'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'
import Seo from 'components/seo/Seo'

function mapSubject(raw: string | null): string | undefined {
  if (!raw) return undefined
  const value = raw.toLowerCase()
  if (value.includes('meerdere') || value.includes('factuur')) {
    return contact.subjects[1]
  }
  if (value.includes('lezing') || value.includes('presentatie')) {
    return contact.subjects[2]
  }
  if (
    value.includes('werksessie') ||
    value.includes('sessie') ||
    value.includes('team')
  ) {
    return contact.subjects[3]
  }
  if (value.includes('boek')) return contact.subjects[0]
  return contact.subjects[4]
}

export default function ContactPage() {
  const [params] = useSearchParams()
  const [selectedSubject, setSelectedSubject] = useState<string | undefined>(
    mapSubject(params.get('subject'))
  )

  useEffect(() => {
    const mapped = mapSubject(params.get('subject'))
    if (mapped) setSelectedSubject(mapped)
  }, [params])

  const chooseSubject = (subject: string) => {
    setSelectedSubject(subject)
    requestAnimationFrame(() => {
      document
        .getElementById('contact-formulier')
        ?.scrollIntoView({ block: 'start' })
    })
  }

  return (
    <>
      <Seo {...seo.contact} />

      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        intro={contact.intro}
      />

      <Section tone="white" ariaLabel="Meerdere boeken bestellen">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
            <SectionHeading
              eyebrow="Meerdere boeken"
              title={contact.books.title}
            />
            <div className="rounded-3xl border border-ink-900/10 bg-cream-50 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-ink-600">
                {contact.books.body}
              </p>
              <Button
                variant="secondary"
                className="mt-5"
                onClick={() => chooseSubject(contact.books.link.subject)}
              >
                {contact.books.link.label}
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="Lezing of werksessie">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
            <SectionHeading
              eyebrow="Lezing of werksessie"
              title={contact.session.title}
            />
            <div className="rounded-3xl border border-ink-900/10 bg-white p-6 sm:p-8">
              <p className="text-base leading-relaxed text-ink-600">
                {contact.session.body}
              </p>
              <Button
                variant="secondary"
                className="mt-5"
                onClick={() => chooseSubject(contact.session.link.subject)}
              >
                {contact.session.link.label}
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="contact-formulier" ariaLabel="Contactformulier">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <h2 className="text-2xl sm:text-3xl">{contact.formTitle}</h2>
              <p className="mt-2 text-base text-ink-500">
                {contact.formIntro} Velden met een * zijn verplicht.
              </p>
              <p className="mt-1 text-base text-ink-500">
                Organisatie en telefoon zijn optioneel.
              </p>
              <div className="mt-6">
                <ContactForm initialSubject={selectedSubject} />
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-3xl border border-ink-900/10 bg-cream-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral-700">
                  Direct
                </p>
                <a
                  href={`mailto:${site.email}`}
                  onClick={() =>
                    track('contact_click', { location: 'contact_page' })
                  }
                  className="mt-2 inline-flex min-h-11 items-center break-words font-display text-2xl text-ink-900 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
                >
                  {site.email}
                </a>
                <p className="mt-3 text-base leading-relaxed text-ink-500">
                  {contact.directMailText} {contact.responseTime}
                </p>
              </div>

              <div className="rounded-3xl border border-ink-900/10 bg-white p-6">
                <p className="text-base font-medium text-ink-900">
                  Nog niet gelezen?
                </p>
                <p className="mt-1 text-base leading-relaxed text-ink-500">
                  Je kunt het boek direct bestellen. Voor meerdere exemplaren of
                  een zakelijke afspraak kun je ook een bericht sturen.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button to="/bestellen" size="sm">
                    Bestel het boek
                  </Button>
                  <Button to="/het-boek" variant="secondary" size="sm">
                    Bekijk het boek
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="Contact- en bedrijfsgegevens">
        <Container>
          <SectionHeading
            eyebrow="Contact- en bedrijfsgegevens"
            title="Liever direct contact."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-ink-900/10 bg-white p-6">
              <dl className="space-y-3 text-base">
                <div>
                  <dt className="text-base text-ink-500">
                    {contact.details.emailLabel}
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex min-h-11 items-center break-words font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 hover:decoration-coral-700"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-base text-ink-500">
                    {contact.details.siteLabel}
                  </dt>
                  <dd>
                    <a
                      href={`https://${site.domain}`}
                      className="inline-flex min-h-11 items-center break-words text-ink-900 underline decoration-ink-900/20 underline-offset-4 hover:decoration-ink-900/50"
                    >
                      {site.domain}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-base text-ink-500">
                    {contact.details.linkedinLabel}
                  </dt>
                  <dd>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center break-words text-ink-900 underline decoration-ink-900/20 underline-offset-4 hover:decoration-ink-900/50"
                    >
                      linkedin.com/in/iepe-soet
                      <span className="sr-only">
                        {' '}
                        (opent in een nieuw venster)
                      </span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-base text-ink-500">
                    {contact.details.responseLabel}
                  </dt>
                  <dd className="text-ink-900">{contact.responseTime}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl border border-ink-900/10 bg-white p-6">
              <h3 className="text-lg font-semibold text-ink-900">
                {contact.details.companyLabel}
              </h3>
              {site.kvk || site.btwId ? (
                <dl className="mt-3 space-y-2 text-base text-ink-700">
                  {site.kvk && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-500">KvK</dt>
                      <dd>{site.kvk}</dd>
                    </div>
                  )}
                  {site.btwId && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-500">btw-id</dt>
                      <dd>{site.btwId}</dd>
                    </div>
                  )}
                </dl>
              ) : (
                <p className="mt-3 text-base leading-relaxed text-ink-500">
                  De bedrijfsgegevens worden aangevuld zodra ze definitief zijn.
                  Gebruik tot die tijd het e-mailadres hiernaast.
                </p>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
