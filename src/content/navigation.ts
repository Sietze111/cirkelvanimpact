export type NavItem = {
  label: string
  to: string
}

export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Het boek', to: '/het-boek' },
  { label: 'De aanpak', to: '/de-aanpak' },
  { label: 'Over Iepe', to: '/over-iepe' },
  { label: 'Contact', to: '/contact' }
]

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'De site',
    items: [
      { label: 'Home', to: '/' },
      { label: 'Het boek', to: '/het-boek' },
      { label: 'De aanpak', to: '/de-aanpak' },
      { label: 'Over Iepe', to: '/over-iepe' },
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
