import { site } from './site'

export const home = {
  hero: {
    eyebrow: 'Welkom bij de Cirkel van Impact',
    title: 'Goede mensen. Mooie ambities. En toch loopt het niet.',
    intro: [
      'Niet omdat mensen niet willen. Maar omdat ergens onderweg de samenhang verloren raakt.',
      'De Cirkel van Impact helpt je één echte opgave te volgen, terug te zoeken naar de eerste zwakke overgang en precies daar gericht te verbeteren wat het werk belemmert.'
    ],
    productLine: site.category,
    subline: 'Zie wat speelt. Kies wat nodig is. Breng beweging.',
    primaryCta: { label: 'Bestel het boek', to: '/bestellen' },
    secondaryCta: { label: 'Bekijk de Cirkel', to: '/de-cirkel' }
  },
  forWhom: {
    eyebrow: 'Herkenning',
    title: 'Dit herken ik.',
    rows: [
      {
        recognise:
          'Iedereen werkt hard, maar niemand kan goed uitleggen of het doel dichterbij komt.',
        helps: 'Houd voortgang, doelbereik en effectbereik uit elkaar.'
      },
      {
        recognise: 'Alles is besproken. Toch weet niemand wat is besloten.',
        helps:
          'Maak zichtbaar welke keuze nodig is, wie mag kiezen en wanneer het besluit terugkomt.'
      },
      {
        recognise:
          'De verantwoordelijkheid is belegd. Capaciteit en mandaat nog niet.',
        helps:
          'Goed organiseren geeft mensen niet alleen verantwoordelijkheid, maar ook de ruimte om te leveren.'
      },
      {
        recognise: 'Goede mensen houden de boel met extra inzet overeind.',
        helps:
          'Kijk naar het werk voordat betrokken mensen organisatorische gaten persoonlijk blijven dichten.'
      }
    ]
  },
  why: {
    eyebrow: 'Waarom dit boek?',
    title: 'Alles is er. Behalve de beweging.',
    paragraphs: [
      'Er zijn ambities, plannen, projecten, overleggen, dashboards en evaluaties. Toch komt de opgave niet vanzelf verder.',
      'Het probleem zit vaak niet in de losse onderdelen, maar in de overdracht ertussen. De volgende ontvangt te weinig richting, betekenis, capaciteit, informatie of beslisruimte en moet opnieuw zoeken, uitleg vragen of raden.',
      'De Cirkel van Impact helpt je zien wat ieder onderdeel moet toevoegen en of de volgende verantwoord verder kan.'
    ],
    wisseltoets: {
      label: 'De wisseltoets',
      text: 'Kan de volgende verantwoord verder, of moet die nog raden?'
    }
  },
  impact: {
    eyebrow: 'Dubbele impact',
    title: 'Impact gaat twee kanten op.',
    cards: [
      {
        number: '01',
        title: 'Het verschil buiten',
        body: 'Het zichtbare verschil dat je met de opgave wilt bereiken voor inwoners, klanten, gebruikers, de organisatie of de leefomgeving.'
      },
      {
        number: '02',
        title: 'Wat het werk binnen doet',
        body: 'De manier waarop het werk is georganiseerd bepaalt of mensen hun vakmanschap kunnen gebruiken of vooral organisatorische gaten moeten dichten.'
      }
    ],
    quote:
      'Een opgave is niet werkelijk geslaagd wanneer buiten iets verbetert, terwijl binnen de rekening door goede mensen wordt betaald.'
  },
  whatYouGet: {
    eyebrow: 'Wat krijg je?',
    title: 'Een boek om naast een echte opgave te leggen',
    items: [
      'De zandloper om te zien waar ambitie en uitvoering elkaar kwijtraken.',
      'De Cirkel van Impact met zes samenhangende onderdelen en beslissen als as.',
      'Zeven praktijkverhalen die laten zien waar het echte werk schuurt.',
      'Per onderdeel een bruikbaar bewijsstuk voor de overdracht.',
      'De impactloop om één echte opgave te volgen.',
      'Zeven patroonwoorden om terugkerend gedoe sneller bespreekbaar te maken.',
      'Werkbladen om de eerste zwakke overgang en één gerichte verbetering vast te leggen.'
    ],
    note: 'Je hoeft niet alles in te vullen. Gebruik alleen wat rond de eerste zwakke overgang helpt.',
    link: { label: 'Bekijk de werkbladen', to: '/werkbladen' }
  },
  circle: {
    eyebrow: 'De Cirkel',
    title: 'Zo kijkt de Cirkel.',
    intro:
      'Zes onderdelen en één as. Geen route die je afloopt, wel een manier om te zien waar het werk stopt.',
    closing:
      'Ieder onderdeel heeft twee opdrachten: het eigen werk goed doen én iets opleveren waarmee de volgende verder kan.',
    link: { label: 'Bekijk de Cirkel', to: '/de-cirkel' }
  },
  worksheets: {
    eyebrow: 'Werkbladen',
    title: 'Leg de Cirkel naast jouw opgave',
    body: 'Download de werkbladen uit het boek en gebruik alleen wat helpt. Begin met één echte opgave. Maak het gedoe feitelijk. Zoek de eerste zwakke overgang en leg één gerichte verbetering vast.',
    link: { label: 'Bekijk de werkbladen', to: '/werkbladen' }
  },
  team: {
    eyebrow: 'Voor teams',
    title: 'Met een team aan de slag?',
    body: 'Wil je meerdere boeken bestellen of de Cirkel gebruiken bij een echte opgave? Dan kijken we eerst wat nodig is. Soms zijn boeken genoeg. Soms helpt een sessie bij de flap. Geen standaardprogramma als dat niets toevoegt.',
    primary: {
      label: 'Vraag teamboeken aan',
      href: 'mailto:info@cirkelvanimpact.nl?subject=Teamboeken%20De%20Cirkel%20van%20Impact'
    },
    secondary: {
      label: 'Bespreek een sessie',
      href: 'mailto:info@cirkelvanimpact.nl?subject=Sessie%20De%20Cirkel%20van%20Impact'
    }
  },
  experience: {
    eyebrow: 'Ervaringen',
    title: 'Laat me weten wat er gebeurt',
    body: 'Wat ben je anders gaan zien? Waar vond je de eerste zwakke overgang? Welke vraag hielp het gesprek verder? Wat veranderde er werkelijk en waar schoot de Cirkel juist tekort?',
    primary: { label: 'Deel je ervaring', to: '/ervaringen' },
    secondary: { label: 'Stel een kritische vraag', to: '/contact' }
  },
  about: {
    eyebrow: 'Over Iepe',
    title: 'Ik heb liefde voor de mensen die het werk moeten doen.',
    paragraphs: [
      'In bijna veertig jaar werkte ik aan projecten, programma’s, strategieën en veranderopgaven. Bij klanten, in projectteams, tijdens trainingen en workshops, in organisaties en verenigingen.',
      'Steeds zag ik betrokken mensen iets opvangen wat in het werk onvoldoende was verbonden: een onduidelijke keuze, ontbrekende capaciteit, informatie zonder betekenis of verantwoordelijkheid zonder mandaat.'
    ],
    accent:
      'Van wirwar naar beeld. Van beeld naar gesprek. Van gesprek naar scherpte. Van scherpte naar beweging.',
    link: { label: 'Lees waarom ik dit boek schreef', to: '/over-iepe' }
  },
  final: {
    eyebrow: 'Bestellen',
    title: 'Leg het boek naast een echte opgave',
    body: 'Volg waar het werk vastloopt, zoek de eerste zwakke overgang en kies één verbetering die klein genoeg is om te doen en stevig genoeg om verschil te maken.',
    primary: { label: 'Bestel het boek', to: '/bestellen' },
    secondary: { label: 'Bestel meerdere boeken', to: '/bestellen#aantal' }
  }
}
