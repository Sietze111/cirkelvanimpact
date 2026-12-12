import { reviewsByRelation, reviewsContent } from 'content/reviews'
import type { Review } from 'content/reviews'
import { seo } from 'content/seo'
import Seo from 'components/seo/Seo'
import OrderBlock from 'components/sections/OrderBlock'
import Container from 'components/ui/Container'
import PageHero from 'components/ui/PageHero'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-ink-900/10 bg-white p-6 sm:p-7">
      <span
        aria-hidden="true"
        className="font-display text-4xl leading-none text-coral-300"
      >
        “
      </span>
      <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-ink-700">
        {review.quote}
      </blockquote>
      <figcaption className="mt-5 border-t border-ink-900/10 pt-4 text-sm">
        <span className="font-semibold text-ink-900">{review.name}</span>
        <span className="block text-ink-500">
          {review.role}
          {review.organisation ? `, ${review.organisation}` : ''}
        </span>
      </figcaption>
    </figure>
  )
}

export default function ReviewsPage() {
  const meelezers = reviewsByRelation('meelezer')
  const lezers = reviewsByRelation('lezer')
  const praktijk = reviewsByRelation('praktijk')
  const { sections } = reviewsContent

  return (
    <>
      <Seo {...seo.reviews} />

      <PageHero
        eyebrow={reviewsContent.eyebrow}
        title={reviewsContent.title}
        intro={reviewsContent.intro[0]}
      />

      <Section tone="white" ariaLabel="Meelezers aan het woord">
        <Container>
          <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-ink-700">
            {reviewsContent.intro.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12">
            <SectionHeading
              title={sections.meelezers.title}
              intro={sections.meelezers.intro}
            />
            {meelezers.length > 0 ? (
              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {meelezers.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-3xl border border-ink-900/10 bg-cream-50 p-7 sm:p-9">
                <h3 className="font-display text-2xl text-ink-900">
                  {sections.meelezers.emptyTitle}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-600">
                  {sections.meelezers.emptyBody}
                </p>
              </div>
            )}
          </div>
        </Container>
      </Section>

      {lezers.length > 0 ? (
        <Section tone="cream" ariaLabel="Reacties van lezers">
          <Container>
            <SectionHeading
              title={sections.lezers.title}
              intro={sections.lezers.intro}
            />
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lezers.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </Container>
        </Section>
      ) : (
        <Section tone="cream" ariaLabel="Reacties van lezers">
          <Container>
            <SectionHeading
              title={sections.lezers.title}
              intro={sections.lezers.intro}
            />
            <div className="mt-8 rounded-3xl border border-dashed border-ink-900/15 bg-white p-7 sm:p-9">
              <p className="max-w-2xl text-base leading-relaxed text-ink-600">
                {sections.lezers.emptyBody}
              </p>
            </div>
          </Container>
        </Section>
      )}

      {praktijk.length > 0 ? (
        <Section tone="white" ariaLabel="Het boek in de praktijk">
          <Container>
            <SectionHeading
              title={sections.praktijk.title}
              intro={sections.praktijk.intro}
            />
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {praktijk.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </Container>
        </Section>
      ) : (
        <Section tone="white" ariaLabel="Het boek in de praktijk">
          <Container>
            <SectionHeading
              title={sections.praktijk.title}
              intro={sections.praktijk.intro}
            />
            <div className="mt-8 rounded-3xl border border-dashed border-ink-900/15 bg-cream-50 p-7 sm:p-9">
              <p className="max-w-2xl text-base leading-relaxed text-ink-600">
                {sections.praktijk.emptyBody}
              </p>
            </div>
          </Container>
        </Section>
      )}

      <OrderBlock
        eyebrow={reviewsContent.orderEyebrow}
        title={reviewsContent.orderTitle}
        body={reviewsContent.orderBody}
        tone="cream"
      />
    </>
  )
}
