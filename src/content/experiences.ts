export type Attribution = 'anonymous' | 'named' | 'private'

export const experiences = {
  eyebrow: 'Ervaringen',
  title: 'Laat me weten wat er gebeurt',
  intro: [
    'Wat ben je anders gaan zien? Waar vond je de eerste zwakke overgang? Welke vraag hielp het gesprek verder? Wat veranderde er werkelijk en waar schoot de Cirkel juist tekort?',
    'Geen succesverhaal nodig. Een eerlijke ervaring is nuttiger.'
  ],
  form: {
    title: 'Deel je ervaring',
    requiredNote: 'Velden met een * zijn verplicht.',
    name: 'Naam',
    organisation: 'Organisatie',
    optional: 'Optioneel',
    email: 'E-mailadres',
    seen: 'Wat ben je anders gaan zien?',
    seenHint: 'Eén situatie is genoeg.',
    transition: 'Waar vond je de eerste zwakke overgang?',
    changed: 'Wat veranderde er werkelijk?',
    shortcoming: 'Waar schoot de Cirkel tekort?',
    attributionLabel: 'Mag ik dit gebruiken?',
    attribution: [
      { value: 'anonymous' as Attribution, label: 'Anoniem' },
      { value: 'named' as Attribution, label: 'Met naam en rol' },
      { value: 'private' as Attribution, label: 'Liever niet publiceren' }
    ],
    consent:
      'Ik ga ermee akkoord dat mijn ervaring wordt gebruikt om te antwoorden. Publicatie gebeurt alleen volgens mijn keuze hierboven.',
    privacyNote:
      'Je ervaring komt per e-mail binnen. Ik gebruik haar om te antwoorden en alleen met jouw toestemming om iets te publiceren. Lees meer in de privacyverklaring.',
    submit: 'Deel je ervaring',
    sending: 'Bezig met versturen…',
    reset: 'Nog een ervaring delen'
  },
  successTitle: 'Dank je wel.',
  successBody:
    'Je ervaring is verstuurd. Ik lees haar zelf en kom er alleen op terug als daar een reden voor is.',
  errorTitle: 'Het versturen lukte niet.',
  errorBody:
    'Probeer het nog eens of mail direct naar info@cirkelvanimpact.nl. Je ervaring is niet verstuurd.',
  validation: {
    name: 'Vul je naam in.',
    email: 'Vul een geldig e-mailadres in.',
    seen: 'Vertel kort wat je anders bent gaan zien, minimaal 10 tekens.',
    consent: 'Je moet instemmen met de privacyverklaring.',
    website: 'Laat dit veld leeg.'
  },
  directMail: 'Liever direct mailen? Dat kan.',
  mailSubject: 'Mijn ervaring met De Cirkel van Impact'
}
