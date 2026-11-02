export type SeoContent = {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
}

export const seo = {
  home: {
    title: 'De Cirkel van Impact | Praktisch boek van Iepe Soet',
    description:
      'Goede mensen, mooie ambities en toch loopt het niet. De Cirkel van Impact helpt je één echte opgave te volgen en de eerste zwakke overgang te vinden.',
    path: '/'
  },
  book: {
    title: 'Het boek | De Cirkel van Impact',
    description:
      'Een boek om naast een echte opgave te leggen. Met de zandloper, de Cirkel met beslissen als as, zeven praktijkverhalen en werkbladen. € 30,00 inclusief btw en verzending.',
    path: '/het-boek'
  },
  circle: {
    title: 'De Cirkel | De Cirkel van Impact',
    description:
      'De zandloper, de zes onderdelen met beslissen als as, de wisseltoets en de impactloop. Zo kijkt de Cirkel naar één echte opgave.',
    path: '/de-cirkel'
  },
  worksheets: {
    title: 'Werkbladen | De Cirkel van Impact',
    description:
      'De werkbladen uit het boek: koerskaart, doelenkaart, regieplan, realisatiebord, duidingsbeeld, ontwikkelnotitie en beslisaanpak en besluitlog.',
    path: '/werkbladen'
  },
  experiences: {
    title: 'Laat me weten wat er gebeurt | De Cirkel van Impact',
    description:
      'Deel wat je anders bent gaan zien, waar je de eerste zwakke overgang vond en waar de Cirkel tekortschoot. Een eerlijke ervaring is nuttiger dan een succesverhaal.',
    path: '/ervaringen'
  },
  reviews: {
    title: 'Reacties | De Cirkel van Impact',
    description:
      'Reacties van lezers van De Cirkel van Impact. Alleen geplaatst met toestemming, zonder verzonnen cijfers of namen.',
    path: '/reviews'
  },
  about: {
    title: 'Over Iepe Soet | De Cirkel van Impact',
    description:
      'Bijna veertig jaar in projecten, teams en organisaties. Waarom Iepe Soet de Cirkel van Impact schreef en wat hem drijft.',
    path: '/over-iepe'
  },
  teams: {
    title: 'Voor teams | De Cirkel van Impact',
    description:
      'Meerdere boeken of de Cirkel gebruiken bij een echte opgave. Kijk samen met Iepe wat nodig is. Soms zijn boeken genoeg, soms helpt een sessie.',
    path: '/voor-teams'
  },
  contact: {
    title: 'Contact | De Cirkel van Impact',
    description:
      'Een vraag over het boek, meerdere exemplaren of een sessie met je team? Mail Iepe of stuur een bericht.',
    path: '/contact'
  },
  checkout: {
    title: 'Bestel het boek | De Cirkel van Impact',
    description:
      'Bestel De Cirkel van Impact voor € 30,00 inclusief 9% btw en verzending binnen Nederland. Betalen met iDEAL.',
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
      'Hoe De Cirkel van Impact omgaat met je gegevens bij bestellingen, contact, ervaringen en analytics.',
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
      'Informatie over levering, verzending en retourneren van De Cirkel van Impact.',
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
