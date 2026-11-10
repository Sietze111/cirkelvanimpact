import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import Section from 'components/ui/Section'

type SessionsBlockProps = {
  eyebrow: string
  title: string
  body: string
  options?: { title: string; body: string }[]
  primary: { label: string; to: string }
  secondary?: { label: string; to: string }
  note?: string
  tone?: 'cream' | 'white' | 'sand'
}

export default function SessionsBlock({
  eyebrow,
  title,
  body,
  options,
  primary,
  secondary,
  note,
  tone = 'cream'
}: SessionsBlockProps) {
  return (
    <Section tone={tone} ariaLabel={title}>
      <Container>
        <div className="rounded-3xl border border-ink-900/10 bg-white p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
            <div>
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-2xl text-3xl leading-[1.08] sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-500">
                {body}
              </p>
              {options && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {options.map((option) => (
                    <div
                      key={option.title}
                      className="rounded-2xl border border-ink-900/10 bg-cream-50 p-4"
                    >
                      <h3 className="text-base font-semibold text-ink-900">
                        {option.title}
                      </h3>
                      <p className="mt-1 text-base leading-relaxed text-ink-500">
                        {option.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              {note && (
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500">
                  {note}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:justify-self-end">
              <Button to={primary.to} size="lg">
                {primary.label}
              </Button>
              {secondary && (
                <Button to={secondary.to} variant="secondary" size="lg">
                  {secondary.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
