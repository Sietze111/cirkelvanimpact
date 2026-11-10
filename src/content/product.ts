import { commerce, formatPrice } from 'shared/commerce'

export type ProductSpec = {
  label: string
  value: string
}

export type TocPart = {
  title: string
  body: string
}

/** Single source for the page count, also used in the Book structured data. */
const pages = 153

export const product = {
  title: 'De Cirkel van Impact',
  subtitle:
    'Waarom harder rennen zelden helpt, en beter verbinden en sturen meestal wel.',
  author: 'Iepe Soet',
  pages,
  shortPromise:
    'Een praktisch boek voor mensen die richting, verbinding en beweging moeten organiseren.',
  description: [
    'Geen nieuwe managementwaarheid. Wel een praktische manier om te zien waar een opgave vastloopt en welke keuze beweging brengt.',
    'De Cirkel van Impact helpt je één echte opgave te volgen en de eerste zwakke overgang te vinden. Daar kies je één gerichte verbetering: klein genoeg om te doen, stevig genoeg om verschil te maken.'
  ],
  audience: [
    'Managers die merken dat het werk wel loopt, maar de opgave niet dichterbij komt.',
    'Project- en programmamanagers die veel overleggen en weinig besluiten zien.',
    'Adviseurs en beleidsmakers die plannen maken voor werk dat mensen daarna moeten doen.',
    'Teamleiders, coaches en trainers die met één echte opgave aan de slag willen.',
    'Iedereen die goede bedoelingen ziet vastlopen in gedoe.'
  ],
  bullets: [
    'De zandloper om te zien waar ambitie en uitvoering elkaar kwijtraken.',
    'De Cirkel van Impact met zes samenhangende onderdelen en beslissen als as.',
    'Zeven praktijkverhalen die laten zien waar het echte werk schuurt.',
    'Per onderdeel een bruikbaar bewijsstuk voor de overdracht.',
    'De impactloop om één echte opgave te volgen.',
    'Zeven patroonwoorden om terugkerend gedoe sneller bespreekbaar te maken.',
    'Werkbladen om de eerste zwakke overgang en één gerichte verbetering vast te leggen.'
  ],
  outcomes: [
    'Je ziet waar een opgave stopt, en waarom.',
    'Je herkent de eerste zwakke overgang in plaats van overal tegelijk te trekken.',
    'Je kiest één gerichte verbetering die klein genoeg is om te doen.',
    'Je hebt taal om met je team over het werk te praten zonder in gedoe te blijven hangen.'
  ],
  toc: [
    {
      title: 'Het gedoe voorbij de goede bedoelingen',
      body: 'Waarom hard werken niet vanzelf beweging oplevert.'
    },
    {
      title: 'De zandloper',
      body: 'Wat zie je echt, en wat zegt dat over de opgave?'
    },
    {
      title: 'De Cirkel van Impact',
      body: 'Zes samenhangende onderdelen en beslissen als as.'
    },
    {
      title: 'De impactloop',
      body: 'Eén echte opgave, van begin tot volgende ronde.'
    },
    {
      title: 'Zeven praktijkverhalen',
      body: 'Waar het echte werk schuurt, en welke vraag het gesprek kantelt.'
    },
    {
      title: 'Zeven patroonwoorden',
      body: 'Terugkerend gedoe sneller herkennen en bespreekbaar maken.'
    },
    {
      title: 'Werkbladen en bewijsstukken',
      body: 'Van inzicht naar één gerichte verbetering.'
    }
  ] as TocPart[],
  specs: [
    { label: 'Titel', value: 'De Cirkel van Impact' },
    {
      label: 'Ondertitel',
      value:
        'Waarom harder rennen zelden helpt, en beter verbinden en sturen meestal wel'
    },
    { label: 'Auteur', value: 'Iepe Soet' },
    { label: 'Taal', value: 'Nederlands' },
    { label: 'Omvang', value: `Circa ${pages} pagina’s` },
    {
      label: 'Prijs',
      value: `${formatPrice(
        commerce.priceCents
      )} inclusief 9% btw en verzending binnen Nederland`
    }
  ] as ProductSpec[],
  cover: '/images/book-cover.svg',
  coverAlt: 'Conceptomslag van het boek De Cirkel van Impact',
  detailImage: '/images/paper-detail.svg',
  detailAlt: 'Werktafel met het boek, papier en aantekeningen',
  excerpt: {
    enabled: false,
    path: '/downloads/inkijkexemplaar.pdf',
    label: 'Blader door het boek',
    sizeLabel: 'PDF',
    note: 'De inkijkpagina’s zijn nog niet beschikbaar. Zodra ze zijn aangeleverd, kun je hier een selectie uit het boek bekijken.'
  },
  order: {
    eyebrow: 'Bestel het boek',
    title: 'Leg het naast je eigen opgave.',
    body: 'Eén boek, één echte opgave. Met de zandloper, de Cirkel, de impactloop en de werkbladen om de eerste zwakke overgang vast te leggen.',
    primary: { label: 'Bestel het boek', to: '/bestellen' },
    secondary: { label: 'Bekijk de aanpak', to: '/de-aanpak' }
  },
  faq: [
    {
      question: 'Voor wie is het boek?',
      answer:
        'Voor managers, project- en programmamanagers, adviseurs, beleidsmakers, teamleiders, coaches en trainers. En voor iedereen die herkent dat goede bedoelingen vastlopen in gedoe.'
    },
    {
      question: 'Hoe snel wordt het boek verzonden?',
      answer:
        'Binnen Nederland is verzending inbegrepen. De actuele leverinformatie staat bij het bestellen. Bestel je op werkdagen voor 15.00 uur, dan proberen we het boek dezelfde of de volgende werkdag te versturen.'
    },
    {
      question: 'Kan ik meerdere boeken bestellen?',
      answer:
        'Ja. Tot tien exemplaren kun je direct bestellen. Heb je meer nodig, of wil je een factuur? Neem contact op, dan stemmen we het samen af.'
    },
    {
      question: 'Kan ik een factuur krijgen?',
      answer:
        'Zakelijk bestellen met factuur is mogelijk. Gebruik de contactroute voor meerdere boeken of een zakelijke bestelling. We spreken de gegevens en levering vooraf af.'
    },
    {
      question: 'Zijn de werkbladen los te downloaden?',
      answer:
        'De werkbladen staan bij De aanpak. Zodra een bestand beschikbaar is, kun je het daar downloaden. Je hoeft niet alles in te vullen: gebruik alleen wat rond jouw eerste zwakke overgang helpt.'
    }
  ]
}
