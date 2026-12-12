export type ReviewRelation = 'meelezer' | 'lezer' | 'praktijk'

export type Review = {
  id: string
  quote: string
  name: string
  role: string
  organisation?: string
  relation: ReviewRelation
  /** Only true when the reviewer explicitly agreed to publication. */
  consentConfirmed: boolean
  showOnHome: boolean
  featured: boolean
  order: number
}

/**
 * Only add reviews here after explicit permission from the reviewer.
 * Never add invented names, ratings or quotes. While there are no public
 * reviews the homepage hides the block and Wat anderen zeggen shows an honest
 * empty state per section.
 */
export const reviews: Review[] = []

export const reviewsContent = {
  eyebrow: 'Wat anderen zeggen',
  title: 'Wat anderen over het boek zeggen',
  intro: [
    'Ik heb mensen gevraagd kritisch naar mijn boek te kijken.',
    'Niet om te horen dat het mooi geworden is. Wel om te weten of het verhaal klopt, herkenbaar is en mensen werkelijk kan helpen.',
    'Dat leverde opmerkingen, verbeteringen en soms stevige discussies op.',
    'Hier lees je wat anderen over het boek zeggen.'
  ],
  sections: {
    meelezers: {
      title: 'Meelezers aan het woord',
      intro:
        'Mensen die het manuscript lazen en kritisch meedachten over inhoud en toon.',
      emptyTitle: 'De eerste reacties komen eraan.',
      emptyBody:
        'Zodra meelezers hun reactie en toestemming hebben gegeven, lees je die hier.'
    },
    lezers: {
      title: 'Reacties van lezers',
      intro:
        'Deze ruimte is gereserveerd voor mensen die het gepubliceerde boek hebben gelezen.',
      emptyBody:
        'Zodra de eerste lezers hun ervaring delen en daar toestemming voor geven, vind je die hier terug.'
    },
    praktijk: {
      title: 'Het boek in de praktijk',
      intro:
        'Ervaringen uit lezingen, werksessies en toepassing in de praktijk.',
      emptyBody:
        'Deze ruimte blijft leeg tot er echte ervaringen zijn om te delen.'
    }
  },
  homeTitle: 'Wat anderen zeggen',
  homeLink: { label: 'Alle reacties', to: '/wat-anderen-zeggen' },
  orderEyebrow: 'Bestel het boek',
  orderTitle: 'Lees het zelf.',
  orderBody:
    'Een paar geloofwaardige reacties zijn genoeg. De rest lees je in het boek.'
}

export function publicReviews(): Review[] {
  return reviews
    .filter((review) => review.consentConfirmed)
    .sort((a, b) => a.order - b.order)
}

export function reviewsByRelation(relation: ReviewRelation): Review[] {
  return publicReviews().filter((review) => review.relation === relation)
}

export function homeReviews(max = 3): Review[] {
  return publicReviews()
    .filter((review) => review.showOnHome)
    .slice(0, max)
}
