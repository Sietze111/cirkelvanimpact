import { Link } from 'react-router-dom'
import { product } from 'content/product'
import { publicReviews, reviewsContent } from 'content/reviews'
import { seo } from 'content/seo'
import { commerce, deliveryMessage, formatPrice } from 'shared/commerce'
import { track } from 'lib/analytics'
import { asset } from 'lib/asset'
import { bookSchema } from 'lib/schema'
import Seo from 'components/seo/Seo'
import JsonLd from 'components/seo/JsonLd'
import Book3D from 'components/media/Book3D'
import FinalCta from 'components/sections/FinalCta'
import Button from 'components/ui/Button'
import CheckList from 'components/ui/CheckList'
import CircleMotif from 'components/ui/CircleMotif'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import Figure from 'components/ui/Figure'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function BookPage() {
  const reviews = publicReviews()

  return (
    <>
      <Seo {...seo.book} />
      <JsonLd data={bookSchema()} />

      <section className="relative overflow-hidden border-b border-ink-900/5 bg-cream-50">
        <div aria-hidden="true" className="absolute inset-0 bg-paper" />
        <CircleMotif className="-right-56 -top-48 size-[36rem] opacity-70" />
        <Container className="relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div>
            <Eyebrow>Het boek</Eyebrow>
            <h1 className="mt-4 max-w-2xl text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">
              Geen nieuwe managementwaarheid
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 sm:text-xl">
              Wel een praktische manier om te zien waar een opgave vastloopt en
              welke keuze beweging brengt.
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-700">
              {product.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-ink-500">
              <span className="font-medium text-ink-900">
                {formatPrice(commerce.priceCents)}
              </span>
              <span>inclusief 9% btw en verzending binnen Nederland</span>
              <span className="inline-flex items-center gap-2">
                <span
                  className="size-2 rounded-full bg-sage-600"
                  aria-hidden="true"
                />
                {deliveryMessage()}
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                to="/bestellen?qty=1"
                size="lg"
                onClick={() => track('order_click', { location: 'book_hero' })}
              >
                Bestel het boek
              </Button>
              <Link
                to="#opbouw"
                className="inline-flex min-h-11 items-center text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
              >
                Bekijk de opbouw
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[22rem] pb-8 lg:max-w-96 lg:pb-0">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rotate-2 rounded-5xl bg-coral-100/70"
            />
            <Book3D priority className="relative" />
            <div className="mt-4 rounded-2xl border border-ink-900/10 bg-white/85 px-4 py-3 text-center">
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

      <Section tone="white" ariaLabel="Voor wie is dit boek?">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Voor wie is dit boek?"
                title="Voor mensen die het werk moeten laten gebeuren."
              />
              <CheckList items={product.audience} className="mt-7" />
            </div>
            <div className="rounded-3xl border border-ink-900/10 bg-cream-50 p-7 sm:p-9">
              <h3 className="font-display text-2xl text-ink-900">
                Herken je dit?
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-700">
                Iedereen werkt hard. Toch komt de opgave niet verder. Niet omdat
                mensen niet willen, maar omdat ergens onderweg de samenhang
                ontbreekt.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-700">
                Dit boek is geen handleiding die je van begin tot eind afloopt.
                Het is een boek om naast één echte opgave te leggen en steeds
                opnieuw te gebruiken.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="Wat levert het je op?">
        <Container>
          <SectionHeading
            eyebrow="Wat levert het je op?"
            title="Na het lezen weet je waar je moet kijken."
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <CheckList items={product.outcomes} />
            <div className="rounded-3xl border border-ink-900/10 bg-white p-7">
              <h3 className="text-xl font-semibold text-ink-900">
                In het boek vind je
              </h3>
              <ul className="mt-4 space-y-3">
                {product.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-base leading-relaxed text-ink-600"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-coral-500"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="opbouw" ariaLabel="De opbouw van het boek">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHeading
              eyebrow="De opbouw van het boek"
              title="Van zien naar kiezen."
              intro="Geen eindeloze theorie. Wel een route van waarnemen naar één gerichte keuze, met werkblokken die je direct kunt gebruiken."
            />
            <ol className="space-y-4">
              {product.toc.map((part, index) => (
                <li
                  key={part.title}
                  className="flex gap-4 rounded-2xl border border-ink-900/10 bg-cream-50 p-5"
                >
                  <span className="font-display text-2xl text-coral-700">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink-900">
                      {part.title}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-ink-500">
                      {part.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="Blader door het boek">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Blader door het boek"
                title="Kijk eerst rustig binnen."
                intro={
                  product.excerpt.enabled
                    ? 'Een selectie pagina’s uit het boek. Zo zie je de toon, de opbouw en een stukje van de praktijk.'
                    : undefined
                }
              />
              {product.excerpt.enabled ? (
                <div className="mt-7">
                  <Button href={asset(product.excerpt.path)} size="lg">
                    {product.excerpt.label}
                  </Button>
                  <p className="mt-2 text-sm text-ink-500">
                    {product.excerpt.sizeLabel}
                  </p>
                </div>
              ) : (
                <div className="mt-7 rounded-3xl border border-ink-900/10 bg-white p-6">
                  <p className="text-base leading-relaxed text-ink-600">
                    {product.excerpt.note}
                  </p>
                  <p className="mt-3 text-base text-ink-500">
                    Tot die tijd vind je op De aanpak al de zandloper, de Cirkel
                    en de impactloop.
                  </p>
                  <Link
                    to="/de-aanpak"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
                  >
                    Bekijk de aanpak
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              )}
            </div>
            <div className="relative mx-auto w-full max-w-xl">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rotate-2 rounded-[2.5rem] bg-sand-200/70"
              />
              <Figure
                src={asset(product.detailImage)}
                alt={product.detailAlt}
                ratio="3 / 2"
                className="relative rounded-4xl border-4 border-white shadow-soft"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="reacties" ariaLabel="Reacties van lezers">
        <Container>
          <SectionHeading
            eyebrow={reviewsContent.eyebrow}
            title={reviewsContent.title}
            align="center"
          />
          {reviews.length > 0 ? (
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {reviews.slice(0, 3).map((review) => (
                <figure
                  key={review.id}
                  className="flex h-full flex-col rounded-3xl border border-ink-900/10 bg-cream-50 p-6"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl leading-none text-coral-300"
                  >
                    “
                  </span>
                  <blockquote className="mt-2 flex-1 text-base leading-relaxed text-ink-700">
                    {review.quote}
                  </blockquote>
                  <figcaption className="mt-5 border-t border-ink-900/10 pt-4 text-sm">
                    <span className="font-semibold text-ink-900">
                      {review.name}
                    </span>
                    <span className="block text-ink-500">
                      {review.role}
                      {review.organisation ? `, ${review.organisation}` : ''}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-ink-900/10 bg-cream-50 p-7 text-center sm:p-9">
              <h3 className="font-display text-2xl text-ink-900">
                {reviewsContent.emptyTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-600">
                {reviewsContent.emptyBody}
              </p>
              <Link
                to="/ervaringen"
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
              >
                {reviewsContent.shareLabel}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="Veelgestelde vragen">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="Veelgestelde vragen"
              title="Even de praktische kant."
            />
            <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
              {product.faq.map((item) => (
                <details key={item.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-2 text-base font-medium text-ink-900">
                    {item.question}
                    <span
                      aria-hidden="true"
                      className="text-xl text-coral-700 transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-500">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <FinalCta
        eyebrow={product.order.eyebrow}
        title={product.order.title}
        body={product.order.body}
        primary={product.order.primary}
        secondary={product.order.secondary}
        tone="white"
      />
    </>
  )
}
