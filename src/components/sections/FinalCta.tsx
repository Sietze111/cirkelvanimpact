import { Link } from 'react-router-dom'
import { home } from 'content/home'
import { commerce, deliveryMessage, formatPrice } from 'shared/commerce'
import { track } from 'lib/analytics'
import Button from 'components/ui/Button'
import CircleMotif from 'components/ui/CircleMotif'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import Section from 'components/ui/Section'

type FinalCtaProps = {
  eyebrow?: string
  title?: string
  body?: string
  primary?: { label: string; to: string }
  secondary?: { label: string; to: string }
  tone?: 'cream' | 'white'
}

export default function FinalCta({
  eyebrow = home.final.eyebrow,
  title = home.final.title,
  body = home.final.body,
  primary = home.final.primary,
  secondary = home.final.secondary,
  tone = 'cream'
}: FinalCtaProps) {
  return (
    <Section tone={tone} ariaLabel="Bestellen">
      <Container className="relative">
        <CircleMotif className="-left-64 -top-72 size-[34rem] opacity-60" />
        <div className="relative mx-auto max-w-2xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-500">
            {body}
          </p>
          <p className="mt-4 text-base text-ink-500">
            {formatPrice(commerce.priceCents)} inclusief 9% btw en verzending
            binnen Nederland.
          </p>
          <p className="mt-1 text-base text-ink-500">{deliveryMessage()}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              to={primary.to}
              size="lg"
              onClick={() => track('order_click', { location: 'final_cta' })}
            >
              {primary.label}
            </Button>
            <Link
              to={secondary.to}
              className="inline-flex min-h-11 items-center text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
            >
              {secondary.label}
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  )
}
