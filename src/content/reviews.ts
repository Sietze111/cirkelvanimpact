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
 * Never add invented names, ratings or quotes. While there are fewer than three
 * public reviews the homepage hides the block, the navigation and sitemap skip
 * Reviews and the route sends visitors to /ervaringen instead.
 */
export const reviews: Review[] = []

export const reviewsContent = {
  eyebrow: 'Reacties',
  title: 'Wat lezers ervan vinden',
  intro:
    'Reacties van mensen die het boek hebben gelezen. We plaatsen alleen wat we mogen gebruiken, met naam en context.',
  emptyTitle: 'De eerste reacties komen eraan.',
  emptyBody:
    'Zodra lezers hun ervaring delen en daar toestemming voor geven, vind je die hier terug.',
  shareLabel: 'Deel je ervaring',
  shareSubject: 'Mijn ervaring met De Cirkel van Impact',
  homeTitle: 'Wat lezers meenemen',
  homeLink: { label: 'Lees alle reacties', to: '/reviews' }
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

/**
 * Reviews only get a place in the navigation and the sitemap once there are
 * enough real, concrete reactions. Until then the route sends visitors to the
 * experience page instead of showing an empty review page.
 */
export const reviewsArePublic = publicReviews().length >= 3
