import { home } from 'content/home'
import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function WorksheetsTeaser() {
  return (
    <Section tone="cream" ariaLabel="Werkbladen">
      <Container>
        <div className="rounded-3xl border border-ink-900/10 bg-white p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
            <div>
              <SectionHeading
                eyebrow={home.worksheets.eyebrow}
                title={home.worksheets.title}
              />
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-500">
                {home.worksheets.body}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:justify-self-end">
              <Button to={home.worksheets.link.to} size="lg">
                {home.worksheets.link.label}
              </Button>
              <p className="max-w-xs text-sm leading-relaxed text-ink-500">
                Negen werkbladen. Je hoeft niet alles in te vullen.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
