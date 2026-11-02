import { reviewsArePublic } from './reviews'

export type NavItem = {
  label: string
  to: string
}

const reviewsItem: NavItem = { label: 'Reviews', to: '/reviews' }

export const mainNav: NavItem[] = [
  { label: 'Het boek', to: '/het-boek' },
  { label: 'De Cirkel', to: '/de-cirkel' },
  { label: 'Werkbladen', to: '/werkbladen' },
  ...(reviewsArePublic ? [reviewsItem] : []),
  { label: 'Over Iepe', to: '/over-iepe' },
  { label: 'Contact', to: '/contact' }
]

export const secondaryNav: NavItem[] = [
  { label: 'Voor teams', to: '/voor-teams' }
]

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'De site',
    items: [
      { label: 'Het boek', to: '/het-boek' },
      { label: 'De Cirkel', to: '/de-cirkel' },
      { label: 'Werkbladen', to: '/werkbladen' },
      { label: 'Over Iepe', to: '/over-iepe' },
      ...(reviewsArePublic ? [reviewsItem] : []),
      { label: 'Contact', to: '/contact' },
      { label: 'Bestellen', to: '/bestellen' }
    ]
  }
]

export const legalNav: NavItem[] = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Voorwaarden', to: '/voorwaarden' },
  { label: 'Levering en retour', to: '/levering-en-retour' },
  { label: 'Cookies', to: '/cookies' }
]
