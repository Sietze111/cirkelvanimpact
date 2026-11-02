export type CircleStep = {
  name: string
  question: string
  description: string
}

export const circle = {
  eyebrow: 'De Cirkel',
  title: 'Eerst zien. Dan duiden. Dan beslissen.',
  intro:
    'Eén echte opgave, zes onderdelen en beslissen als as. De Cirkel helpt je zien waar het werk verzwakt en welke keuze het weer in beweging brengt.',
  hourglass: {
    title: 'De zandloper: wat zie je echt?',
    paragraphs: [
      'De zandloper helpt je scheiden wat er gebeurt, wat het betekent en welke keuze er nodig is. Niet alles tegelijk. Eerst waarnemen, dan duiden, dan beslissen.',
      'Zo voorkom je dat een gevoel van drukte wordt verward met voortgang, of dat een goede discussie wordt verward met een genomen besluit.'
    ],
    questions: ['Wat zien we?', 'Wat betekent dat?', 'Welke keuze vraagt dit?']
  },
  ring: {
    title: 'De Cirkel: zes onderdelen en één as',
    intro:
      'De ring bestaat uit zes onderdelen. Beslissen vormt de as: zonder keuzes blijft de Cirkel een rondje.',
    steps: [
      {
        name: 'Positioneren',
        question: 'Waar staan we voor?',
        description:
          'Bepaal de richting en het verschil dat je wilt maken. En lever een koers op waar de volgende op verder kan.'
      },
      {
        name: 'Vertalen',
        question: 'Wat betekent die koers concreet?',
        description:
          'Maak de koers concreet voor het werk van vandaag: prioriteiten, rollen en keuzes. Zodat de volgende niet opnieuw hoeft te vragen wat er bedoeld wordt.'
      },
      {
        name: 'Organiseren',
        question: 'Wie moet dit waarmaken, en kan dat ook?',
        description:
          'Zorg dat verantwoordelijkheid samengaat met capaciteit en mandaat. Anders vullen mensen de gaten persoonlijk op.'
      },
      {
        name: 'Realiseren',
        question: 'Wat leveren we werkelijk?',
        description:
          'Lever wat is afgesproken en maak zichtbaar waar het schuurt. Niet alles oplossen, wel eerlijk benoemen wat de volgende nodig heeft.'
      },
      {
        name: 'Monitoren',
        question: 'Wat zien we, en wat betekent dat?',
        description:
          'Kijk verder dan de cijfers. Wat valt op, wat betekent het voor de opgave en welke keuze vraagt dat?'
      },
      {
        name: 'Ontwikkelen',
        question: 'Wat doen we de volgende ronde anders?',
        description:
          'Leer per ronde wat beter kan en leg vast wat de volgende ronde anders moet.'
      }
    ] as CircleStep[],
    axis: {
      name: 'Beslissen',
      question: 'Welke keuze vraagt dit?',
      description:
        'Leg vast welke keuze nodig is, wie mag kiezen en wanneer het besluit terugkomt. Daarvoor gebruik je de beslisaanpak en besluitlog.'
    }
  },
  wissel: {
    title: 'De wissel: ontvangen, toevoegen, doorgeven',
    paragraphs: [
      'De overgang is de plek tussen twee onderdelen. De wissel is het werk dat daar gebeurt: ontvangen, toevoegen en bruikbaar doorgeven.',
      'Ieder onderdeel heeft twee opdrachten: het eigen werk goed doen én iets opleveren waarmee de volgende verder kan.'
    ],
    toets: {
      label: 'De wisseltoets',
      text: 'Kan de volgende verantwoord verder, of moet die nog raden?'
    }
  },
  loop: {
    title: 'De impactloop: één opgave, één beweging',
    paragraphs: [
      'De impactloop is de werkinstructie voor één echte opgave. Je loopt de onderdelen niet af als een checklist, maar als een gesprek: wat zien we, wat betekent dat, welke keuze vraagt dit?',
      'Na één ronde weet je waar de eerste zwakke overgang zit en welke gerichte verbetering de meeste beweging oplevert. Daarna doe je het opnieuw, met wat je hebt geleerd.'
    ],
    center: 'Eén echte opgave',
    labels: ['Wat zien we?', 'Wat betekent dat?', 'Welke keuze vraagt dit?']
  },
  evidence: {
    title: 'Zeven bewijsstukken',
    intro:
      'Per onderdeel hoort een bewijsstuk. Geen formulier ter verantwoording, maar werkmateriaal van de wissel: het maakt zichtbaar wat is gekozen en waarmee de volgende verder moet.',
    items: [
      {
        step: 'Positioneren',
        title: 'Koerskaart',
        body: 'Waar staan we voor, en welk verschil willen we echt maken?'
      },
      {
        step: 'Vertalen',
        title: 'Doelenkaart',
        body: 'Wat betekent die koers concreet voor het werk van vandaag?'
      },
      {
        step: 'Organiseren',
        title: 'Regieplan',
        body: 'Wie moet dit waarmaken, met welke capaciteit en welk mandaat?'
      },
      {
        step: 'Realiseren',
        title: 'Realisatiebord',
        body: 'Wat is er werkelijk opgeleverd, en waar loopt het vast?'
      },
      {
        step: 'Monitoren',
        title: 'Duidingsbeeld',
        body: 'Wat zien we, wat betekent dat, en welke keuze vraagt het?'
      },
      {
        step: 'Ontwikkelen',
        title: 'Ontwikkelnotitie',
        body: 'Wat doen we de volgende ronde anders, en wie zorgt daarvoor?'
      },
      {
        step: 'Beslissen',
        title: 'Beslisaanpak en besluitlog',
        body: 'Welke keuze is gemaakt, door wie, en wanneer komt het besluit terug?'
      }
    ]
  },
  questions: {
    title: 'De drie vaste vragen',
    intro:
      'Ze zijn eenvoudig genoeg om te onthouden en streng genoeg om een gesprek uit de vaagheid te halen.',
    items: [
      {
        question: 'Wat zien we?',
        body: 'Waarnemen zonder meteen te verklaren of op te lossen.'
      },
      {
        question: 'Wat betekent dat?',
        body: 'Duiden wat het voor de opgave en de mensen betekent.'
      },
      {
        question: 'Welke keuze vraagt dit?',
        body: 'Vertalen naar een besluit met eigenaar en vervolg.'
      }
    ]
  },
  cta: {
    title: 'Nieuwsgierig geworden?',
    body: 'Het boek laat zien hoe je de Cirkel en de impactloop in één echte opgave gebruikt.',
    primary: { label: 'Bestel het boek', to: '/bestellen' },
    secondary: { label: 'Bekijk het boek', to: '/het-boek' }
  }
}
