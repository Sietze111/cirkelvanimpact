import { commerce, formatDate, formatPrice, orderDates } from 'shared/commerce'

export type ProductSpec = {
  label: string
  value: string
}

export const product = {
  title: 'De Cirkel van Impact',
  subtitle: 'Van goede bedoeling naar echte beweging',
  author: 'Iepe Soet',
  shortPromise:
    'Een praktisch boek voor mensen die richting, verbinding en beweging moeten organiseren.',
  description: [
    'Goede mensen. Mooie ambities. En toch loopt het niet.',
    'De Cirkel van Impact helpt je eerder zien waar de samenhang verloren raakt en wat nodig is om weer beweging te krijgen.'
  ],
  audience: {
    lead: 'Voor mensen die met anderen iets voor elkaar moeten krijgen.',
    items: [
      'managers;',
      'project- en programmaleiders;',
      'adviseurs;',
      'beleidsmakers;',
      'professionals die samenwerking en verandering organiseren.'
    ],
    closing: 'Vaak zonder overal zelf de baas over te zijn.'
  },
  contents: [
    {
      title: 'Herkennen',
      body: 'Waarom komen goede mensen en mooie plannen soms nauwelijks verder?'
    },
    {
      title: 'Begrijpen',
      body: 'Waar raakt de samenhang verloren en waarom blijft het gedoe terugkomen?'
    },
    {
      title: 'Verder komen',
      body: 'Hoe maak je zichtbaar wat nodig is en zorg je dat afspraken en besluiten werkelijk doorwerken?'
    }
  ],
  circle: {
    title: 'Een glimp van de Cirkel',
    paragraphs: [
      'De Cirkel van Impact verbindt zes onderdelen, met beslissen als as.',
      'Het interessante zit vooral in de wissels: kan de volgende verder, of moet die opnieuw beginnen?',
      'Hoe dat werkt, lees je in het boek.'
    ]
  },
  excerpt: {
    enabled: false,
    path: '/downloads/inkijkexemplaar.pdf',
    label: 'Blader door het boek',
    sizeLabel: 'PDF',
    note: 'De inkijkpagina’s zijn nog niet beschikbaar. Zodra het boek bij de drukker ligt, kun je hier een selectie lezen.'
  },
  specs: [
    { label: 'Titel', value: 'De Cirkel van Impact' },
    { label: 'Ondertitel', value: 'Van goede bedoeling naar echte beweging' },
    { label: 'Auteur', value: 'Iepe Soet' },
    { label: 'Taal', value: 'Nederlands' },
    {
      label: 'Prijs',
      value: `${formatPrice(
        commerce.priceCents
      )} inclusief 9% btw en verzending binnen Nederland`
    },
    {
      label: 'Verzendkosten',
      value: commerce.shippingIncluded
        ? `Inbegrepen binnen ${commerce.shippingScope}`
        : 'Nog te bevestigen'
    },
    {
      label: 'Verwachte verzending',
      value: `Vanaf ${orderDates().shipping}`
    },
    { label: 'Boekpresentatie', value: orderDates().presentation }
  ] as ProductSpec[],
  pendingSpecs: [
    { label: 'ISBN', value: 'Volgt zodra het boek is aangemeld.' },
    { label: 'Uitvoering', value: 'Volgt bij de definitieve druk.' },
    { label: 'Pagina-aantal', value: 'Volgt bij de definitieve druk.' }
  ] as ProductSpec[],
  cover: '/images/book-cover.svg',
  coverAlt: 'Omslag van het boek De Cirkel van Impact',
  detailImage: '/images/paper-detail.svg',
  detailAlt: 'Werktafel met papier en aantekeningen',
  /** Kept for the legal delivery page and the order block. */
  dates: {
    preorderOpens: formatDate(commerce.preorderOpensAt),
    presentation: orderDates().presentation,
    shipping: orderDates().shipping
  },
  order: {
    eyebrow: 'Bestel het boek',
    title: 'Bestel het boek',
    body: 'Een praktisch boek voor mensen die richting, verbinding en beweging moeten organiseren.'
  }
}
