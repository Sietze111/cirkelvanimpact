import { Link } from 'react-router-dom'
import { approach } from 'content/approach'
import { seo } from 'content/seo'
import { worksheets } from 'content/worksheets'
import { asset } from 'lib/asset'
import CircleRing from 'components/media/CircleRing'
import HourglassDiagram from 'components/media/HourglassDiagram'
import ImpactLoopDiagram from 'components/media/ImpactLoopDiagram'
import SessionsBlock from 'components/sections/SessionsBlock'
import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import Eyebrow from 'components/ui/Eyebrow'
import PageHero from 'components/ui/PageHero'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'
import Seo from 'components/seo/Seo'
import { classNames } from 'utils'

export default function ApproachPage() {
  return (
    <>
      <Seo {...seo.approach} />

      <PageHero
        eyebrow={approach.eyebrow}
        title={approach.title}
        intro={approach.intro}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button to={approach.primaryCta.to}>
            {approach.primaryCta.label}
          </Button>
          <Link
            to={approach.secondaryCta.to}
            className="inline-flex min-h-11 items-center text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
          >
            {approach.secondaryCta.label}
          </Link>
        </div>
      </PageHero>

      <Section tone="white" ariaLabel="Waarom beweging vastloopt">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow={approach.why.eyebrow}
                title={approach.why.title}
              />
              <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed text-ink-700">
                {approach.why.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="mx-auto w-full max-w-md">
                <HourglassDiagram />
              </div>
              <div className="rounded-3xl border border-ink-900/10 bg-cream-50 p-6">
                <h3 className="font-display text-xl text-ink-900">
                  {approach.why.hourglass.title}
                </h3>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-ink-700">
                  {approach.why.hourglass.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <ol className="mt-5 space-y-2 border-t border-ink-900/10 pt-4">
                  {approach.why.hourglass.questions.map((question, index) => (
                    <li key={question} className="flex gap-3 text-base">
                      <span className="font-display text-coral-700">
                        0{index + 1}
                      </span>
                      <span className="text-ink-900">{question}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-ink-900/10 pt-10">
            <h3 className="text-2xl text-ink-900">
              {approach.why.impact.title}
            </h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {approach.why.impact.cards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-3xl border border-ink-900/10 bg-cream-50 p-6"
                >
                  <h4 className="text-lg font-semibold text-ink-900">
                    {card.title}
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-ink-600">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-5 max-w-3xl border-l-2 border-coral-500 pl-4 text-base leading-relaxed text-ink-700">
              {approach.why.impact.note}
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="De Cirkel van Impact">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="mx-auto w-full max-w-md">
              <CircleRing />
            </div>
            <div>
              <SectionHeading
                eyebrow="Overzicht"
                title={approach.ring.title}
                intro={approach.ring.intro}
              />
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-700">
                Je loopt de ring niet af als een checklist. Je gebruikt hem om
                te zien waar één echte opgave stopt en welke keuze daar nodig
                is.
              </p>
              <Link
                to="#zes-onderdelen"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
              >
                Bekijk de zes onderdelen
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="zes-onderdelen" ariaLabel="De zes onderdelen">
        <Container>
          <SectionHeading
            eyebrow="De zes onderdelen"
            title="Zes onderdelen, twee opdrachten per onderdeel."
            intro="Ieder onderdeel doet het eigen werk goed én levert iets op waarmee de volgende verder kan."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {approach.ring.steps.map((step, index) => (
              <article
                key={step.name}
                className="flex h-full flex-col rounded-3xl border border-ink-900/10 bg-cream-50 p-6"
              >
                <p className="font-display text-2xl text-coral-700">
                  0{index + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-ink-900">
                  {step.name}
                </h3>
                <p className="mt-1 text-base font-medium text-coral-800">
                  {step.question}
                </p>
                <p className="mt-3 flex-1 text-base leading-relaxed text-ink-600">
                  {step.description}
                </p>
                <p className="mt-4 border-t border-ink-900/10 pt-3 text-base text-ink-500">
                  Bewijsstuk:{' '}
                  <span className="text-ink-900">{step.evidence}</span>
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="petrol" ariaLabel="Beslissen vormt de as">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Eyebrow tone="light">{approach.axis.eyebrow}</Eyebrow>
              <h2 className="mt-3 max-w-2xl text-3xl leading-[1.08] text-cream-50 sm:text-4xl lg:text-5xl">
                {approach.axis.title}
              </h2>
              <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-cream-100/85">
                {approach.axis.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-cream-50/20 bg-white/5 p-6 sm:p-8">
              <h3 className="font-display text-2xl text-cream-50">
                {approach.ring.axis.name}
              </h3>
              <p className="mt-2 text-base text-cream-100/85">
                {approach.ring.axis.description}
              </p>
              <ul className="mt-5 space-y-3 border-t border-cream-50/15 pt-5">
                {approach.axis.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-base text-cream-50"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-coral-300"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-base text-cream-100/70">
                Bewijsstuk: {approach.ring.axis.evidence}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="cream" ariaLabel="De wissel">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow={approach.wissel.eyebrow}
                title={approach.wissel.title}
              />
              <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed text-ink-700">
                {approach.wissel.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-coral-200 bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral-700">
                {approach.wissel.toets.label}
              </p>
              <blockquote className="mt-3 font-display text-2xl leading-snug text-ink-900 sm:text-3xl">
                “{approach.wissel.toets.text}”
              </blockquote>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" ariaLabel="Zo gebruik je de Cirkel">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="mx-auto w-full max-w-md">
              <ImpactLoopDiagram />
            </div>
            <div>
              <SectionHeading
                eyebrow={approach.use.eyebrow}
                title={approach.use.title}
              />
              <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-ink-700">
                {approach.use.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ol className="mt-7 grid gap-3 sm:grid-cols-2">
                {approach.use.steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-2xl border border-ink-900/10 bg-cream-50 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral-700">
                      Stap 0{index + 1}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-ink-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-ink-500">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section
        tone="cream"
        id="werkbladen"
        ariaLabel="Werkbladen en hulpmiddelen"
      >
        <Container>
          <SectionHeading
            eyebrow={worksheets.eyebrow}
            title={worksheets.title}
            intro={worksheets.intro}
          />

          <p className="mt-6 max-w-3xl border-l-2 border-coral-500 pl-4 text-base leading-relaxed text-ink-700">
            {worksheets.note}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {worksheets.items.map((worksheet) => {
              const isExample = worksheet.slug === worksheets.example
              return (
                <article
                  key={worksheet.slug}
                  className={classNames(
                    'flex h-full flex-col rounded-2xl border bg-white p-5',
                    isExample
                      ? 'border-coral-300 shadow-sm'
                      : 'border-ink-900/10'
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold text-ink-900">
                      {worksheet.title}
                    </h3>
                    {isExample && (
                      <span className="shrink-0 rounded-full bg-coral-100 px-2.5 py-1 text-xs font-semibold text-coral-800">
                        {worksheets.exampleLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-ink-500">
                    {worksheet.body}
                  </p>
                  <div className="mt-4 border-t border-ink-900/10 pt-3">
                    <p className="text-base text-ink-500">
                      {worksheet.format}
                      {worksheet.size ? ` · ${worksheet.size}` : ''}
                    </p>
                    {worksheet.file ? (
                      <Button
                        href={asset(worksheet.file)}
                        download
                        variant="secondary"
                        size="sm"
                        className="mt-2 w-full text-base"
                      >
                        {worksheets.downloadLabel}
                      </Button>
                    ) : (
                      <p className="mt-2 text-base font-medium text-ink-500">
                        {worksheets.unavailableLabel}
                      </p>
                    )}
                  </div>
                </article>
              )
            })}
          </div>

          <p className="mt-5 text-base text-ink-500">
            {worksheets.availableNote}
          </p>
        </Container>
      </Section>

      <div id="met-een-team">
        <SessionsBlock
          eyebrow={approach.team.eyebrow}
          title={approach.team.title}
          body={approach.team.body}
          options={approach.team.options}
          primary={approach.team.primary}
          secondary={approach.team.secondary}
          note={approach.team.note}
          tone="white"
        />
      </div>
    </>
  )
}
