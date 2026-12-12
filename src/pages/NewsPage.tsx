import { Link } from 'react-router-dom'
import { hasNews, newsByKind, newsContent, publishedNews } from 'content/news'
import type { NewsItem } from 'content/news'
import { seo } from 'content/seo'
import { formatDate } from 'shared/commerce'
import { asset } from 'lib/asset'
import Seo from 'components/seo/Seo'
import OrderBlock from 'components/sections/OrderBlock'
import Container from 'components/ui/Container'
import PageHero from 'components/ui/PageHero'
import Section from 'components/ui/Section'
import SectionHeading from 'components/ui/SectionHeading'

function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink-900/10 bg-white">
      {item.image && (
        <img
          src={asset(item.image)}
          alt={item.imageAlt || ''}
          className="aspect-[16/9] w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral-700">
          {formatDate(item.date)}
        </p>
        <h3 className="mt-2 font-display text-2xl leading-snug text-ink-900">
          {item.title}
        </h3>
        <p className="mt-3 flex-1 text-base leading-relaxed text-ink-600">
          {item.excerpt}
        </p>
        {item.source && (
          <p className="mt-4 text-sm text-ink-500">
            {newsContent.sourceLabel}: {item.source}
          </p>
        )}
        {item.url && (
          <div className="mt-4">
            {item.url.startsWith('http') ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
              >
                {newsContent.readLabel}
                <span aria-hidden="true">→</span>
              </a>
            ) : (
              <Link
                to={item.url}
                className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 transition hover:decoration-coral-700"
              >
                {newsContent.readLabel}
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function NewsPage() {
  const latest = publishedNews()
  const articles = newsByKind('artikel')
  const lectures = newsByKind('lezing')

  return (
    <>
      <Seo {...seo.news} />

      <PageHero
        eyebrow={newsContent.eyebrow}
        title={newsContent.title}
        intro={newsContent.intro[0]}
      />

      <Section tone="white" ariaLabel="Laatste nieuws">
        <Container>
          <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-ink-700">
            {newsContent.intro.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12">
            <SectionHeading title={newsContent.latestTitle} />
            {hasNews() ? (
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {latest.map((item) => (
                  <NewsCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-3xl border border-ink-900/10 bg-cream-50 p-7 sm:p-9">
                <h3 className="font-display text-2xl text-ink-900">
                  {newsContent.empty.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-600">
                  {newsContent.empty.body}
                </p>
              </div>
            )}
          </div>
        </Container>
      </Section>

      {articles.length > 0 && (
        <Section tone="cream" ariaLabel="Artikelen en interviews">
          <Container>
            <SectionHeading title={newsContent.articlesTitle} />
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((item) => (
                <NewsCard key={item.id} item={item} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {lectures.length > 0 && (
        <Section tone="white" ariaLabel="Lezingen en presentaties">
          <Container>
            <SectionHeading title={newsContent.lecturesTitle} />
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {lectures.map((item) => (
                <NewsCard key={item.id} item={item} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <OrderBlock
        eyebrow={newsContent.orderEyebrow}
        title={newsContent.orderTitle}
        body={newsContent.orderBody}
        tone="cream"
      />
    </>
  )
}
