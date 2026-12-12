import { hasNews } from './news'

export type NavItem = {
  label: string
  to: string
}

const baseNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Het boek', to: '/het-boek' },
  { label: 'Wat anderen zeggen', to: '/wat-anderen-zeggen' }
]

const tailNav: NavItem[] = [
  { label: 'Over Iepe', to: '/over-iepe' },
  { label: 'Contact', to: '/contact' }
]

/**
 * In het nieuws is prepared but stays out of the menu until there is at least
 * one published news item.
 */
export const mainNav: NavItem[] = hasNews()
  ? [...baseNav, { label: 'In het nieuws', to: '/in-het-nieuws' }, ...tailNav]
  : [...baseNav, ...tailNav]

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'De site',
    items: [...mainNav, { label: 'Bestellen', to: '/bestellen' }]
  }
]

export const legalNav: NavItem[] = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Voorwaarden', to: '/voorwaarden' },
  { label: 'Levering en retour', to: '/levering-en-retour' },
  { label: 'Cookies', to: '/cookies' }
]
