import data from './news.json'

export type NewsKind = 'nieuws' | 'artikel' | 'lezing'

export type NewsItem = {
  /** Stable key, for example `boekpresentatie-2027`. */
  id: string
  /** Date only, `YYYY-MM-DD`. */
  date: string
  title: string
  excerpt: string
  kind: NewsKind
  /** Optional image path in `public/`, for example `/images/nieuws/...`. */
  image?: string
  imageAlt?: string
  /** Link to the full item. Can be an external URL or an internal path. */
  url?: string
  /** Original publication, for articles and interviews. */
  source?: string
  /** Set to true only when the item is ready to be shown publicly. */
  published: boolean
}

const items = (data.items as NewsItem[]).filter((item) => item.published)

export function publishedNews(): NewsItem[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date))
}

export function newsByKind(kind: NewsKind): NewsItem[] {
  return publishedNews().filter((item) => item.kind === kind)
}

export function hasNews(): boolean {
  return items.length > 0
}

export const newsContent = {
  eyebrow: 'In het nieuws',
  title: 'De Cirkel van Impact in het nieuws',
  intro: [
    'Het boek krijgt zijn eigen leven.',
    'Hier verzamel ik berichten, artikelen en interviews over De Cirkel van Impact.',
    'Ook vind je hier nieuws over de boekpresentatie, lezingen en andere momenten waarop het boek onderwerp van gesprek is.'
  ],
  latestTitle: 'Laatste nieuws',
  articlesTitle: 'Artikelen en interviews',
  lecturesTitle: 'Lezingen en presentaties',
  empty: {
    title: 'Het eerste bericht volgt bij de boekpresentatie.',
    body: 'Zodra er echt nieuws is, verschijnt het hier en komt deze pagina in het menu.'
  },
  articleEmpty:
    'Er zijn nog geen externe publicaties waarin het boek wordt besproken.',
  lectureEmpty:
    'De boekpresentatie en lezingen worden hier vermeld zodra de data vaststaan.',
  sourceLabel: 'Bron',
  readLabel: 'Lees het bericht',
  orderEyebrow: 'Bestel het boek',
  orderTitle: 'Lees het zelf.',
  orderBody:
    'De boekpresentatie is op 1 februari 2027. De verwachte verzending start daarna.'
}
