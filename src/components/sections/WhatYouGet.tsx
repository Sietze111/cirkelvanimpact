import { home } from 'content/home'
import { product } from 'content/product'
import { asset } from 'lib/asset'
import Button from 'components/ui/Button'
import CheckList from 'components/ui/CheckList'
import Container from 'components/ui/Container'
import Figure from 'components/ui/Figure'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

export default function WhatYouGet() {
  return (
    <Section tone="cream" ariaLabel="Wat je krijgt">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={home.whatYouGet.eyebrow}
              title={home.whatYouGet.title}
            />
            <CheckList items={home.whatYouGet.items} className="mt-7" />

            <p className="mt-7 max-w-xl border-l-2 border-coral-500 pl-4 text-base leading-relaxed text-ink-600">
              {home.whatYouGet.note}
            </p>

            <div className="mt-7">
              <Button to={home.whatYouGet.link.to} variant="secondary">
                {home.whatYouGet.link.label}
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -rotate-2 rounded-[2.5rem] bg-sand-200/70"
            />
            <Figure
              src={asset(product.detailImage)}
              alt={product.detailAlt}
              ratio="3 / 2"
              className="relative rounded-4xl border-4 border-cream-50 shadow-soft"
            />
            <div className="absolute -bottom-6 inset-x-5 rounded-2xl border border-ink-900/10 bg-white/95 p-4 shadow-card backdrop-blur sm:inset-x-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral-700">
                Eén echte opgave
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-700">
                Eén boek, één opgave, één gerichte verbetering.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
