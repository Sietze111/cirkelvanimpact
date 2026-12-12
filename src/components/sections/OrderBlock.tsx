import { commerce, formatPrice, orderDates } from 'shared/commerce'
import { product } from 'content/product'
import { track } from 'lib/analytics'
import BookCover from 'components/media/BookCover'
import Button from 'components/ui/Button'
import CircleMotif from 'components/ui/CircleMotif'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import Section from 'components/ui/Section'

type OrderBlockProps = {
  eyebrow?: string
  title?: string
  body?: string
  tone?: 'cream' | 'white'
}

export default function OrderBlock({
  eyebrow = product.order.eyebrow,
  title = product.order.title,
  body = product.order.body,
  tone = 'cream'
}: OrderBlockProps) {
  const dates = orderDates()

  return (
    <Section tone={tone} ariaLabel="Bestel het boek">
      <Container className="relative">
        <CircleMotif className="-right-64 -top-72 size-[34rem] opacity-60" />
        <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div className="mx-auto w-full max-w-64">
            <BookCover />
          </div>

          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-3 text-3xl leading-[1.08] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-700">
              {body}
            </p>

            <dl className="mt-6 grid max-w-xl gap-3 text-base sm:grid-cols-2">
              <div className="rounded-2xl border border-ink-900/10 bg-white p-4">
                <dt className="text-ink-500">Prijs</dt>
                <dd className="mt-1 font-semibold text-ink-900">
                  {formatPrice(commerce.priceCents)} incl. btw en verzending
                </dd>
              </div>
              <div className="rounded-2xl border border-ink-900/10 bg-white p-4">
                <dt className="text-ink-500">Boekpresentatie</dt>
                <dd className="mt-1 font-semibold text-ink-900">
                  {dates.presentation}
                </dd>
              </div>
              <div className="rounded-2xl border border-ink-900/10 bg-white p-4 sm:col-span-2">
                <dt className="text-ink-500">Verwachte verzending</dt>
                <dd className="mt-1 font-semibold text-ink-900">
                  Vanaf {dates.shipping}
                </dd>
              </div>
            </dl>

            <div className="mt-7">
              <Button
                to="/bestellen?qty=1"
                size="lg"
                onClick={() =>
                  track('order_click', { location: 'order_block' })
                }
              >
                Bestel het boek
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
