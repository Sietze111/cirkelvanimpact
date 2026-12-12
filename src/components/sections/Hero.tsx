import { home } from 'content/home'
import { commerce, formatPrice } from 'shared/commerce'
import { track } from 'lib/analytics'
import Book3D from 'components/media/Book3D'
import Button from 'components/ui/Button'
import CircleMotif from 'components/ui/CircleMotif'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      <div aria-hidden="true" className="absolute inset-0 bg-paper" />
      <CircleMotif className="-left-80 top-20 size-[40rem] opacity-70" />
      <Container className="relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div className="animate-fade-up">
          <Eyebrow>{home.hero.eyebrow}</Eyebrow>
          <p className="mt-4 text-lg font-medium text-coral-700">
            {home.hero.subtitle}
          </p>
          <h1 className="mt-3 max-w-2xl text-[2.65rem] leading-[1.02] sm:text-6xl lg:text-[4.2rem]">
            {home.hero.title}
          </h1>
          <div className="mt-6 max-w-xl space-y-3 text-lg leading-relaxed text-ink-700 sm:text-xl">
            {home.hero.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-ink-900">
            {home.hero.productLine}
          </p>

          <div className="mt-8">
            <Button
              to={home.hero.primaryCta.to}
              size="lg"
              onClick={() => track('order_click', { location: 'hero' })}
            >
              {home.hero.primaryCta.label}
            </Button>
          </div>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-ink-500">
            <span className="inline-flex items-center gap-2">
              <span
                className="size-2 rounded-full bg-sage-600"
                aria-hidden="true"
              />
              {formatPrice(commerce.priceCents)} incl. btw en verzending
            </span>
            <span>Pre-order</span>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[25rem] pb-12 lg:max-w-[27rem] lg:pb-0">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rotate-3 rounded-5xl bg-coral-100/80 sm:-inset-6"
          />
          <Book3D priority className="relative" />
          <div className="absolute -right-2 bottom-10 rounded-2xl border border-ink-900/10 bg-cream-50 px-4 py-3 shadow-card sm:-right-5">
            <p className="font-display text-2xl leading-none text-coral-700">
              {formatPrice(commerce.priceCents)}
            </p>
            <p className="mt-1 text-xs uppercase tracking-wider text-ink-500">
              incl. btw en verzending
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
