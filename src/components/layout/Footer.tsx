import { Link } from 'react-router-dom'
import { footerNav, legalNav } from 'content/navigation'
import { site } from 'content/site'
import Container from 'components/ui/Container'

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 0 0 3.28 5c0 1.08.88 1.97 1.97 1.97A1.97 1.97 0 0 0 7.22 5C7.22 3.91 6.34 3 5.25 3ZM20.72 13.37c0-3.3-1.76-4.84-4.11-4.84-1.9 0-2.75 1.04-3.23 1.78V8.5h-3.38c.05.95 0 11.5 0 11.5h3.38v-6.42c0-.34.03-.68.13-.93.27-.68.9-1.39 1.94-1.39 1.37 0 1.92 1.04 1.92 2.57V20h3.38l-.03-6.63Z" />
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-petrol-900 text-cream-50">
      <Container className="py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <Link
              to="/"
              className="inline-flex min-h-11 items-center font-display text-2xl leading-tight tracking-tight"
            >
              De Cirkel <span className="text-coral-300">van Impact</span>
            </Link>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-cream-100/70">
              {site.category}
            </p>
            <div className="mt-6 space-y-1 text-base">
              <a
                href={`mailto:${site.email}`}
                className="flex min-h-11 items-center break-all text-cream-50 underline decoration-cream-50/30 underline-offset-4 transition hover:decoration-cream-50"
              >
                {site.email}
              </a>
              <a
                href={`https://${site.domain}`}
                className="flex min-h-11 items-center text-cream-100/65 transition hover:text-cream-50"
              >
                {site.domain}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-cream-100/65 transition hover:text-cream-50"
              >
                <LinkedInIcon />
                LinkedIn
                <span className="sr-only">(opent in een nieuw venster)</span>
              </a>
            </div>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-cream-100/70">
                {group.title}
              </h2>
              <ul className="mt-3 space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="flex min-h-11 items-center text-base text-cream-100/75 transition hover:text-cream-50"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {(site.kvk || site.btwId) && (
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-cream-50/15 pt-5 text-xs text-cream-100/70">
            <span className="font-semibold uppercase tracking-[0.14em]">
              Bedrijfsgegevens
            </span>
            {site.kvk && <span>KvK {site.kvk}</span>}
            {site.btwId && <span>btw-id {site.btwId}</span>}
          </div>
        )}

        <div className="mt-8 flex flex-col gap-4 border-t border-cream-50/15 pt-5 text-base text-cream-100/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} De Cirkel van Impact · {site.author}
          </p>
          <nav aria-label="Juridisch">
            <ul className="flex flex-wrap gap-x-5 gap-y-0">
              {legalNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="flex min-h-11 items-center transition hover:text-cream-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  )
}
