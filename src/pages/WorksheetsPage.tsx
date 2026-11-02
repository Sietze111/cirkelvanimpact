import { seo } from 'content/seo'
import { worksheets } from 'content/worksheets'
import { track } from 'lib/analytics'
import { asset } from 'lib/asset'
import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import PageHero from 'components/ui/PageHero'
import Section from 'components/ui/Section'
import Seo from 'components/seo/Seo'

export default function WorksheetsPage() {
  const available = worksheets.items.filter(
    (worksheet) => worksheet.file !== null
  )

  return (
    <>
      <Seo {...seo.worksheets} />

      <PageHero
        eyebrow={worksheets.eyebrow}
        title={worksheets.title}
        intro={worksheets.intro}
      />

      <Section tone="white">
        <Container>
          <div className="rounded-3xl border border-coral-200 bg-cream-50 p-6 sm:p-8">
            <Eyebrow>Gebruik wat helpt</Eyebrow>
            <p className="mt-2 max-w-3xl font-display text-xl leading-snug text-ink-900 sm:text-2xl">
              {worksheets.note}
            </p>
          </div>

          {available.length === 0 && (
            <p className="mt-6 text-sm text-ink-500">
              {worksheets.availableNote}
            </p>
          )}

          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {worksheets.items.map((worksheet) => (
              <li
                key={worksheet.slug}
                className="flex h-full flex-col rounded-2xl border border-ink-900/10 bg-cream-50 p-5"
              >
                <h2 className="text-lg font-semibold text-ink-900">
                  {worksheet.title}
                </h2>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-ink-500">
                  {worksheet.body}
                </p>
                <div className="mt-4">
                  {worksheet.file ? (
                    <Button
                      href={asset(worksheet.file)}
                      download
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        track('sample_download', { worksheet: worksheet.slug })
                      }
                    >
                      {worksheets.downloadLabel} · {worksheet.format}
                    </Button>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-ink-900/15 px-3 py-1 text-xs font-medium text-ink-500">
                      {worksheets.unavailableLabel}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl">{worksheets.closing.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-500">
              {worksheets.closing.body}
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button to={worksheets.closing.primary.to} size="lg">
                {worksheets.closing.primary.label}
              </Button>
              <Button
                to={worksheets.closing.secondary.to}
                variant="secondary"
                size="lg"
              >
                {worksheets.closing.secondary.label}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
