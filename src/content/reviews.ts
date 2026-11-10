export type Review = {
  id: string
  quote: string
  name: string
  role: string
  organisation?: string
  relation: string
  consentConfirmed: boolean
  showOnHome: boolean
  featured: boolean
  order: number
}

/**
 * Only add reviews here after explicit permission from the reviewer.
 * Never add invented names, ratings or quotes. While there are no public
 * reviews the homepage hides the block and Het boek shows an honest empty state.
 */
export const reviews: Review[] = []

export const reviewsContent = {
  eyebrow: 'Reacties van lezers',
  title: 'Wat lezers erin herkennen',
  intro:
    'Reacties van mensen die het boek hebben gelezen. We plaatsen alleen wat we mogen gebruiken, met naam en context.',
  emptyTitle: 'De eerste reacties komen eraan.',
  emptyBody:
    'Zodra lezers hun ervaring delen en daar toestemming voor geven, vind je die hier terug.',
  shareLabel: 'Deel je ervaring',
  shareSubject: 'Mijn ervaring met De Cirkel van Impact',
  homeTitle: 'Wat lezers erin herkennen.',
  homeLink: { label: 'Bekijk het boek', to: '/het-boek' }
}

export function publicReviews(): Review[] {
  return reviews
    .filter((review) => review.consentConfirmed)
    .sort((a, b) => a.order - b.order)
}

export function homeReviews(max = 3): Review[] {
  return publicReviews()
    .filter((review) => review.showOnHome)
    .slice(0, max)
}
