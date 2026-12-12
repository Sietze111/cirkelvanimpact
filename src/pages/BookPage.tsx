import { product } from 'content/product'
import { seo } from 'content/seo'
import { commerce, formatPrice, orderDates } from 'shared/commerce'
import { track } from 'lib/analytics'
import { asset } from 'lib/asset'
import { bookSchema } from 'lib/schema'
import Seo from 'components/seo/Seo'
import JsonLd from 'components/seo/JsonLd'
import Book3D from 'components/media/Book3D'
import CircleRing from 'components/media/CircleRing'
import OrderBlock from 'components/sections/OrderBlock'
import Button from 'components/ui/Button'
import CheckList from 'components/ui/CheckList'
import CircleMotif from 'components/ui/CircleMotif'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import Figure from 'components/ui/Figure'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function BookPage() {
  const dates = orderDates()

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
              De wereld heeft geen gebrek aan modellen.
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-ink-700 sm:text-xl">
              <p>
                Toch zie ik in organisaties steeds hetzelfde gebeuren. Mooie
                ambities worden niet vanzelf uitvoerbaar werk. Informatie leidt
                niet automatisch tot inzicht. En een overleg levert nog geen
                besluit op.
              </p>
              <p>
                Na bijna veertig jaar werken aan projecten, teams en
                organisaties heb ik mijn ervaringen bij elkaar gebracht.
              </p>
              <p>Dat werd De Cirkel van Impact.</p>
              <p>
                Een praktisch boek dat helpt om eerder te zien waar samenhang
                verloren raakt en wat nodig is om verder te komen.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-ink-500">
              <span className="font-medium text-ink-900">
                {formatPrice(commerce.priceCents)}
              </span>
              <span>inclusief 9% btw en verzending binnen Nederland</span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                to="/bestellen?qty=1"
                size="lg"
                onClick={() => track('order_click', { location: 'book_hero' })}
              >
                Bestel het boek
              </Button>
              <a
                href="#praktische-informatie"
                className="inline-flex min-h-11 items-center text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
              >
                Praktische informatie
              </a>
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
                pre-order · presentatie {dates.presentation}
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
                title="Voor wie is dit boek?"
              />
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700">
                {product.audience.lead}
              </p>
              <CheckList items={product.audience.items} className="mt-6" />
              <p className="mt-5 text-lg font-medium text-ink-900">
                {product.audience.closing}
              </p>
            </div>
            <div className="rounded-3xl border border-ink-900/10 bg-cream-50 p-7 sm:p-9">
              <h3 className="font-display text-2xl text-ink-900">
                Herken je dit?
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-700">
                Er wordt veel besproken, maar weinig besloten. Mensen krijgen
                verantwoordelijkheid zonder voldoende ruimte om te handelen.
                Iedereen is druk, maar de gezamenlijke bedoeling raakt uit
                beeld.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-700">
                Dit boek helpt je om daar eerder bij stil te staan. Niet met een
                nieuwe methode, wel met een scherper beeld van wat er in het
                werk gebeurt.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="Wat vind je in het boek?">
        <Container>
          <SectionHeading
            eyebrow="Wat vind je in het boek?"
            title="Drie bewegingen."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {product.contents.map((item, index) => (
              <article
                key={item.title}
                className="rounded-3xl border border-ink-900/10 bg-white p-6 sm:p-7"
              >
                <p className="font-display text-3xl text-coral-700">
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-600">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white" id="de-cirkel" ariaLabel="Een glimp van de Cirkel">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="mx-auto w-full max-w-md">
              <CircleRing />
            </div>
            <div>
              <SectionHeading
                eyebrow="Een glimp van de Cirkel"
                title="Eén beeld, geen handleiding."
              />
              <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-ink-700">
                {product.circle.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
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
                intro="Een beperkte inkijk: een persoonlijk tekstfragment, een herkenbare praktijksituatie en een fragment dat de schrijfstijl laat zien."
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

      <Section
        tone="white"
        id="praktische-informatie"
        ariaLabel="Praktische boekinformatie"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="Praktische boekinformatie"
              title="Even de feiten."
            />
            <div>
              <dl className="divide-y divide-ink-900/10 border-y border-ink-900/10">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6"
                  >
                    <dt className="text-base text-ink-500">{spec.label}</dt>
                    <dd className="text-base font-medium text-ink-900 sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 space-y-2 text-sm text-ink-500">
                {product.pendingSpecs.map((spec) => (
                  <p key={spec.label}>
                    <span className="font-medium text-ink-700">
                      {spec.label}:
                    </span>{' '}
                    {spec.value}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <OrderBlock tone="cream" />
    </>
  )
}
