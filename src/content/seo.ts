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
      'Iedereen werkt hard, toch komt de opgave niet verder. De Cirkel van Impact helpt je één echte opgave volgen en de eerste zwakke overgang vinden.',
    path: '/'
  },
  book: {
    title: 'Het boek | De Cirkel van Impact',
    description:
      'Geen nieuwe managementwaarheid. Een praktisch boek over één echte opgave, de eerste zwakke overgang en gerichte verbetering. € 30,00 inclusief btw en verzending.',
    path: '/het-boek'
  },
  approach: {
    title: 'De aanpak | De Cirkel van Impact',
    description:
      'De zandloper, de zes onderdelen met beslissen als as, de wisseltoets en de impactloop. Zo gebruik je de Cirkel bij één echte opgave.',
    path: '/de-aanpak'
  },
  about: {
    title: 'Over Iepe Soet | De Cirkel van Impact',
    description:
      'Bijna veertig jaar in projecten, teams en organisaties. Waarom Iepe Soet de Cirkel van Impact schreef en wat hem drijft.',
    path: '/over-iepe'
  },
  contact: {
    title: 'Contact | De Cirkel van Impact',
    description:
      'Een vraag over het boek, meerdere exemplaren, een lezing of een werksessie? Mail Iepe of stuur een bericht.',
    path: '/contact'
  },
  experiences: {
    title: 'Laat me weten wat er gebeurt | De Cirkel van Impact',
    description:
      'Deel wat je anders bent gaan zien, waar je de eerste zwakke overgang vond en waar de Cirkel tekortschoot. Een eerlijke ervaring is nuttiger dan een succesverhaal.',
    path: '/ervaringen'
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
