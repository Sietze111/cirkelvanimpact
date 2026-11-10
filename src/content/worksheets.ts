export type Worksheet = {
  slug: string
  title: string
  body: string
  /** Path in `public/` once the file exists; null means it is not available yet. */
  file: string | null
  format: string
  /** File size once it is known, for example "180 kB". */
  size: string | null
}

export const worksheets = {
  eyebrow: 'Werkbladen en hulpmiddelen',
  title: 'Leg de Cirkel naast jouw opgave',
  intro:
    'De hulpmiddelen volgen de onderdelen van het boek. Begin met één echte opgave. Maak het gedoe feitelijk. Zoek de eerste zwakke overgang en leg één gerichte verbetering vast.',
  note: 'Je hoeft niet alle werkbladen in te vullen. Pak alleen het bewijsstuk dat rond jouw zwakke overgang versterking vraagt.',
  example: 'overzicht-cirkel-van-impact',
  exampleLabel: 'Begin hier',
  availableNote: 'Deze werkbladen komen binnenkort beschikbaar.',
  unavailableLabel: 'Nog niet beschikbaar',
  downloadLabel: 'Download het werkblad',
  items: [
    {
      slug: 'overzicht-cirkel-van-impact',
      title: 'Overzicht Cirkel van Impact',
      body: 'De zes onderdelen, beslissen als as en de drie vaste vragen op één vel.',
      file: null,
      format: 'PDF',
      size: null
    },
    {
      slug: 'impactloopkaart',
      title: 'Impactloopkaart',
      body: 'Om één echte opgave te volgen van begin tot volgende ronde.',
      file: null,
      format: 'PDF',
      size: null
    },
    {
      slug: 'koerskaart',
      title: 'Koerskaart',
      body: 'Waar staan we voor, en welk verschil willen we maken?',
      file: null,
      format: 'PDF',
      size: null
    },
    {
      slug: 'doelenkaart',
      title: 'Doelenkaart',
      body: 'Wat betekent die koers concreet voor het werk van vandaag?',
      file: null,
      format: 'PDF',
      size: null
    },
    {
      slug: 'regieplan',
      title: 'Regieplan',
      body: 'Wie moet dit waarmaken, en kan dat ook?',
      file: null,
      format: 'PDF',
      size: null
    },
    {
      slug: 'realisatiebord',
      title: 'Realisatiebord',
      body: 'Wat leveren we werkelijk, en waar schuurt het?',
      file: null,
      format: 'PDF',
      size: null
    },
    {
      slug: 'duidingsbeeld',
      title: 'Duidingsbeeld',
      body: 'Wat zien we, en wat betekent dat?',
      file: null,
      format: 'PDF',
      size: null
    },
    {
      slug: 'ontwikkelnotitie',
      title: 'Ontwikkelnotitie',
      body: 'Wat doen we de volgende ronde anders?',
      file: null,
      format: 'PDF',
      size: null
    },
    {
      slug: 'beslisaanpak-en-besluitlog',
      title: 'Beslisaanpak en besluitlog',
      body: 'Welke keuze vraagt dit, wie beslist en wanneer komt het terug?',
      file: null,
      format: 'PDF',
      size: null
    }
  ] as Worksheet[]
}
