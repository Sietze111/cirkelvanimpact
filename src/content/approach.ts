export type CircleStep = {
  name: string
  question: string
  description: string
  evidence: string
}

export const approach = {
  eyebrow: 'De aanpak',
  title: 'Eerst zien. Dan duiden. Dan beslissen.',
  intro:
    'Eén echte opgave, zes onderdelen en beslissen als as. De Cirkel helpt je zien waar het werk verzwakt en welke keuze het weer in beweging brengt.',
  primaryCta: { label: 'Bespreek de mogelijkheden', to: '/contact' },
  secondaryCta: { label: 'Bekijk het boek', to: '/het-boek' },
  why: {
    eyebrow: 'Waarom beweging vastloopt',
    title: 'Het probleem zit meestal tussen de onderdelen.',
    paragraphs: [
      'Er zijn ambities, plannen, projecten, overleggen en dashboards. Toch komt de opgave niet vanzelf verder.',
      'De losse onderdelen zijn vaak niet het probleem. De overdracht ertussen wel. De volgende ontvangt te weinig richting, betekenis, capaciteit, informatie of beslisruimte en moet opnieuw zoeken, uitleg vragen of raden.'
    ],
    hourglass: {
      title: 'De zandloper: wat zie je echt?',
      paragraphs: [
        'De zandloper helpt je scheiden wat er gebeurt, wat het betekent en welke keuze er nodig is. Niet alles tegelijk.',
        'Zo voorkom je dat drukte wordt verward met voortgang, of een goed gesprek met een genomen besluit.'
      ],
      questions: [
        'Wat zien we?',
        'Wat betekent dat?',
        'Welke keuze vraagt dit?'
      ]
    },
    impact: {
      title: 'Impact gaat twee kanten op',
      cards: [
        {
          title: 'Het verschil buiten',
          body: 'Het zichtbare verschil dat je met de opgave wilt bereiken voor inwoners, klanten, gebruikers, de organisatie of de leefomgeving.'
        },
        {
          title: 'Wat het werk binnen doet',
          body: 'De manier waarop het werk is georganiseerd bepaalt of mensen hun vakmanschap kunnen gebruiken of vooral gaten moeten dichten.'
        }
      ],
      note: 'Een opgave is niet werkelijk geslaagd wanneer buiten iets verbetert, terwijl binnen de rekening door goede mensen wordt betaald.'
    }
  },
  ring: {
    title: 'De Cirkel van Impact',
    intro:
      'De ring bestaat uit zes onderdelen. Beslissen vormt de as: zonder keuzes blijft de Cirkel een rondje.',
    steps: [
      {
        name: 'Positioneren',
        question: 'Waar staan we voor?',
        description:
          'Bepaal de richting en het verschil dat je wilt maken. En lever een koers op waar de volgende op verder kan.',
        evidence: 'Koerskaart'
      },
      {
        name: 'Vertalen',
        question: 'Wat betekent die koers concreet?',
        description:
          'Maak de koers concreet voor het werk van vandaag: prioriteiten, rollen en keuzes. Zodat de volgende niet opnieuw hoeft te vragen wat er bedoeld wordt.',
        evidence: 'Doelenkaart'
      },
      {
        name: 'Organiseren',
        question: 'Wie moet dit waarmaken, en kan dat ook?',
        description:
          'Zorg dat verantwoordelijkheid samengaat met capaciteit en mandaat. Anders vullen mensen de gaten persoonlijk op.',
        evidence: 'Regieplan'
      },
      {
        name: 'Realiseren',
        question: 'Wat leveren we werkelijk?',
        description:
          'Lever wat is afgesproken en maak zichtbaar waar het schuurt. Niet alles oplossen, wel eerlijk benoemen wat de volgende nodig heeft.',
        evidence: 'Realisatiebord'
      },
      {
        name: 'Monitoren',
        question: 'Wat zien we, en wat betekent dat?',
        description:
          'Kijk verder dan de cijfers. Wat valt op, wat betekent het voor de opgave en welke keuze vraagt dat?',
        evidence: 'Duidingsbeeld'
      },
      {
        name: 'Ontwikkelen',
        question: 'Wat doen we de volgende ronde anders?',
        description:
          'Leer per ronde wat beter kan en leg vast wat de volgende ronde anders moet.',
        evidence: 'Ontwikkelnotitie'
      }
    ] as CircleStep[],
    axis: {
      name: 'Beslissen',
      question: 'Welke keuze vraagt dit?',
      description:
        'Leg vast welke keuze nodig is, wie mag kiezen en wanneer het besluit terugkomt.',
      evidence: 'Beslisaanpak en besluitlog'
    }
  },
  axis: {
    eyebrow: 'Beslissen vormt de as',
    title: 'Zonder keuzes blijft de Cirkel een rondje.',
    paragraphs: [
      'Beslissen is geen zevende stap. Het is de as waar de andere onderdelen op terugvallen.',
      'Een besluit is pas bruikbaar als duidelijk is welke keuze is gemaakt, wie eigenaar is en wanneer het terugkomt. Daarvoor gebruik je de beslisaanpak en besluitlog.'
    ],
    points: [
      'Welke keuze vraagt dit?',
      'Wie mag die keuze maken?',
      'Wanneer komt het besluit terug?'
    ]
  },
  wissel: {
    eyebrow: 'De wissel',
    title: 'Kan de volgende verder, of moet die nog raden?',
    paragraphs: [
      'De overgang is de plek tussen twee onderdelen. De wissel is het werk dat daar gebeurt: ontvangen, toevoegen en bruikbaar doorgeven.',
      'Ieder onderdeel heeft twee opdrachten: het eigen werk goed doen én iets opleveren waarmee de volgende verder kan.'
    ],
    toets: {
      label: 'De wisseltoets',
      text: 'Kan de volgende verantwoord verder, of moet die nog raden?'
    }
  },
  use: {
    eyebrow: 'Zo gebruik je de Cirkel',
    title: 'Eén opgave, één ronde, één gerichte verbetering.',
    paragraphs: [
      'De impactloop is de werkinstructie voor één echte opgave. Je loopt de onderdelen niet af als een checklist, maar als een gesprek.',
      'Na één ronde weet je waar de eerste zwakke overgang zit en welke gerichte verbetering de meeste beweging oplevert. Daarna doe je het opnieuw, met wat je hebt geleerd.'
    ],
    steps: [
      {
        title: 'Kies één echte opgave',
        body: 'Niet je hele portfolio. Eén opgave waar mensen nu op vastlopen.'
      },
      {
        title: 'Volg de wissels',
        body: 'Kijk per overgang of de volgende verantwoord verder kan of nog moet raden.'
      },
      {
        title: 'Kies één gerichte verbetering',
        body: 'Klein genoeg om te doen. Stevig genoeg om het werk echt te veranderen.'
      },
      {
        title: 'Doe een volgende ronde',
        body: 'Gebruik wat je hebt geleerd en leg vast wat anders moet.'
      }
    ],
    loop: {
      title: 'De impactloop',
      center: 'Eén echte opgave',
      labels: ['Wat zien we?', 'Wat betekent dat?', 'Welke keuze vraagt dit?']
    }
  },
  team: {
    eyebrow: 'Met een team aan de slag',
    title: 'Soms zijn boeken genoeg. Soms helpt een sessie.',
    body: 'Wil je meerdere boeken bestellen of de Cirkel gebruiken bij een echte opgave? Dan kijken we eerst wat nodig is. Geen standaardprogramma als dat niets toevoegt.',
    options: [
      {
        title: 'Teamboeken',
        body: 'Voor een team, directie of relatie. We stemmen aantal, levering en een eventuele factuur vooraf af.'
      },
      {
        title: 'Sessie bij de flap',
        body: 'Samen één echte opgave door de Cirkel halen. Geen theater, wel scherp kijken en één keuze maken.'
      }
    ],
    note: 'We stemmen vooraf eerlijk af wat past, wat niet en wat het kost.',
    primary: {
      label: 'Bespreek de mogelijkheden',
      to: '/contact?subject=Werksessie'
    },
    secondary: {
      label: 'Vraag meerdere boeken aan',
      to: '/contact?subject=Meerdere boeken'
    }
  }
}
