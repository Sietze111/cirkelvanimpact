import { hasNews } from './news'

export type SeoContent = {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
}

export const seo = {
  home: {
    title: 'De Cirkel van Impact | Boek van Iepe Soet',
    description:
      'Goede mensen. Mooie ambities. En toch loopt het niet. De Cirkel van Impact helpt je zien waar het vastloopt en wat nodig is om weer beweging te krijgen.',
    path: '/'
  },
  book: {
    title: 'Het boek | De Cirkel van Impact',
    description:
      'Een praktisch boek over samenhang, keuzes en beweging. Voor mensen die met anderen iets voor elkaar moeten krijgen. € 30,00 inclusief btw en verzending.',
    path: '/het-boek'
  },
  reviews: {
    title: 'Wat anderen zeggen | De Cirkel van Impact',
    description:
      'Wat meelezers en lezers over De Cirkel van Impact zeggen. Alleen echte, goedgekeurde reacties met naam en context.',
    path: '/wat-anderen-zeggen'
  },
  news: {
    title: 'In het nieuws | De Cirkel van Impact',
    description:
      'Berichten, artikelen, interviews en lezingen over De Cirkel van Impact.',
    path: '/in-het-nieuws',
    noindex: !hasNews()
  },
  about: {
    title: 'Over Iepe Soet | De Cirkel van Impact',
    description:
      'Bijna veertig jaar in projecten, teams en organisaties. Waarom Iepe Soet De Cirkel van Impact schreef en wat hem drijft.',
    path: '/over-iepe'
  },
  contact: {
    title: 'Contact | De Cirkel van Impact',
    description:
      'Een vraag over het boek, meerdere exemplaren, een lezing of een werksessie? Stuur Iepe een bericht.',
    path: '/contact'
  },
  worksheetRequest: {
    title: 'Werkbladen aanvragen | De Cirkel van Impact',
    description:
      'Vraag de werkbladen bij het boek aan. Deze route is nog niet actief.',
    path: '/werkbladen/aanvragen',
    noindex: true
  },
  checkout: {
    title: 'Bestel het boek | De Cirkel van Impact',
    description:
      'Bestel De Cirkel van Impact als pre-order voor € 30,00 inclusief 9% btw en verzending binnen Nederland. De boekpresentatie is op 1 februari 2027.',
    path: '/bestellen'
  },
  thankYou: {
    title: 'Bestelling afgerond | De Cirkel van Impact',
    description: 'Je bestelling bij De Cirkel van Impact.',
    path: '/bestellen/bedankt',
    noindex: true
  },
  privacy: {
    title: 'Privacyverklaring | De Cirkel van Impact',
    description:
      'Hoe De Cirkel van Impact omgaat met je gegevens bij bestellingen, contact, werkbladen en analytics.',
    path: '/privacy'
  },
  terms: {
    title: 'Algemene voorwaarden | De Cirkel van Impact',
    description:
      'De algemene voorwaarden voor bestellingen en levering van De Cirkel van Impact.',
    path: '/voorwaarden'
  },
  delivery: {
    title: 'Levering en retour | De Cirkel van Impact',
    description:
      'Informatie over de pre-order, levering, verzending en retourneren van De Cirkel van Impact.',
    path: '/levering-en-retour'
  },
  cookies: {
    title: 'Cookies | De Cirkel van Impact',
    description:
      'Welke cookies en vergelijkbare technieken De Cirkel van Impact gebruikt.',
    path: '/cookies'
  },
  notFound: {
    title: 'Pagina niet gevonden | De Cirkel van Impact',
    description: 'Deze pagina bestaat niet of is verplaatst.',
    path: '/404',
    noindex: true
  }
} satisfies Record<string, SeoContent>
