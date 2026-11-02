import { practice } from 'content/practice'
import Container from 'components/ui/Container'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function PracticeStories() {
  return (
    <Section tone="white" ariaLabel="Praktijkverhalen">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={practice.eyebrow} title={practice.title} />
            <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed text-ink-700">
              {practice.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="divide-y divide-ink-900/10 self-center border-y border-ink-900/10">
            {practice.quotes.map((quote) => (
              <figure key={quote} className="py-5 first:pt-0 last:pb-0">
                <blockquote className="font-display text-xl leading-snug text-ink-900 sm:text-2xl">
                  “{quote}”
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
