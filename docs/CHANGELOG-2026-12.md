# Changelog website — december 2026

Oplevering van de aanpassing op basis van de definitieve opdracht van december
2026. De bestaande site is het uitgangspunt gebleven: dezelfde kleuren,
typografie, papierstructuur, componenten, checkout en contactflow. De site legt
het boek niet meer uit, maar brengt de bezoeker van herkenning naar vertrouwen
en bestellen.

## Behoud

- Visuele identiteit: crème, petrol, koraal, Fraunces en Inter, het
  papiermotief en de rustige opbouw.
- De boekpresentatie met de 3D-omslag en de platte omslag als fallback.
- De bestaande checkout met Mollie, demo-modus, orderstatus en
  bevestigingsmail.
- Het contactformulier met validatie, honeypot, tijdscontrole en optionele
  Turnstile.
- De juridische pagina's, analytics, structured data, sitemap en 404-pagina.
- Bestaande herbruikbare componenten zoals `Button`, `Section`, `PageHero`,
  `Figure`, `CheckList` en `CircleMotif`.

## Navigatie

- Hoofdmenu: Home · Het boek · Wat anderen zeggen · In het nieuws · Over Iepe ·
  Contact, met een opvallende knop Bestel het boek.
- In het nieuws staat klaar in de configuratie maar verschijnt pas in het menu
  zodra er minimaal één gepubliceerd bericht is.
- De footer volgt hetzelfde menu en houdt de juridische links apart.

## Verwijderd

- Pagina's en routes: `/de-aanpak`, de losse Cirkel-uitleg, `/werkbladen`,
  `/impactscan` en `/voor-teams` als zelfstandige pagina.
- De openbare werkbladen, downloads en het werkbladenoverzicht.
- Het ervaringenformulier en de ervaringenpagina.
- Componenten die alleen die pagina's gebruikten: `CoreInsight`,
  `CircleStrip`, `PracticalUse`, `HourglassDiagram`, `ImpactLoopDiagram`,
  `SessionsBlock`, `FinalCta` en `ExperienceForm`.
- De inhoudsmodellen `approach.ts`, `worksheets.ts`, `experiences.ts`,
  `practice.ts` en `teams.ts`.
- De zesdelige Cirkel-uitleg, patroonwoorden, bewijsstukken en het
  stappenplan op de site.

## Oude links

De oude adressen blijven werken:

| Oud | Nieuw |
| --- | --- |
| `/de-aanpak`, `/de-methode`, `/de-cirkel` | `/het-boek#de-cirkel` |
| `/werkbladen`, `/impactscan`, `/de-impactscan` | `/het-boek` |
| `/voor-teams` | `/contact?subject=Werksessie%20met%20een%20team` |
| `/reviews`, `/ervaringen` | `/wat-anderen-zeggen` |

De verwijzingen staan zowel in de client-router als in `netlify.toml` (301).

## Home

Zes blokken, in deze volgorde:

1. Opening met de vaste titel, ondertitel, tekst, boekomslag en bestelknop.
2. Herken je dit? met drie situaties en de afsluiting.
3. Eerder zien waar het vastloopt met vijf opbrengsten en een link naar Het
   boek.
4. Wat anderen zeggen met maximaal drie goedgekeurde citaten. Het blok
   verbergt zich zolang er geen citaten zijn.
5. Over Iepe met de vaste tekst en een portret.
6. Bestel het boek met omslag, prijs, presentatiedatum, verwachte
   verzenddatum en bestelknop.

## Het boek

Zeven blokken: opening, voor wie, wat je vindt, een korte glimp van de Cirkel,
bladeren (met eerlijke melding zolang de inkijk ontbreekt), praktische
boekinformatie en bestellen. Alleen bevestigde gegevens staan als feit; ISBN,
uitvoering en pagina-aantal staan zichtbaar als "volgt".

## Wat anderen zeggen

Nieuwe pagina `/wat-anderen-zeggen` met de vaste intro, een sectie voor
meelezers, een gereserveerde sectie voor lezersreacties, een gereserveerde
sectie voor de praktijk en een bestelblok. Alleen reacties met expliciete
toestemming worden getoond. Zonder reacties staat er een eerlijke lege staat.

## In het nieuws

Nieuwe pagina `/in-het-nieuws` met intro, laatste nieuws in omgekeerde
chronologische volgorde, artikelen en interviews, lezingen en presentaties, en
een bestelblok. Berichten staan in `src/content/news.json` en zijn te beheren
via `.pages.yml` (Pages CMS). Zolang er geen gepubliceerd bericht is, staat de
pagina niet in het menu of de sitemap en is zij `noindex`.

## Over Iepe

Drie blokken met de vaste teksten: Ik ben Iepe Soet, Van flap naar boek, en
Lezingen en werksessies met een contactknop. De placeholderbeelden zijn
vervangen zodra echte foto's beschikbaar zijn.

## Contact

Titel "Heb je een vraag over het boek?" met de vaste intro en precies deze
onderwerpen:

- Vraag over het boek
- Meerdere boeken bestellen
- Lezing of presentatie
- Werksessie met een team
- Anders

Na verzenden volgt een ontvangstbevestiging. Organisatie en telefoon zijn
optioneel.

## Bestellen en bevestiging

- Het boek staat als pre-order: bestellen kan vanaf 20 december 2026.
- De boekpresentatie is op 1 februari 2027.
- De verwachte verzending start op 2 februari 2027.
- Besteldatum, presentatiedatum en verwachte verzenddatum staan los van
  elkaar in de checkout, op de bedanktpagina en in de bevestigingsmail.
- Meerdere exemplaren blijven mogelijk tot het bestaande maximum van tien;
  daarboven verwijst de pagina naar Contact.
- Structured data gebruikt `PreOrder` en bevat geen onbevestigd
  pagina-aantal of uitvoering meer.

## Werkbladen na aankoop

De openbare werkbladen zijn weg. Na een bestelling kan de bevestigingsmail een
persoonlijke aanvraagknop bevatten. Die link is ondertekend en hergebruikt naam,
e-mailadres en ordernummer. De route werkt pas als beide flags aan staan:

- `VITE_WORKSHEETS_ENABLED=true` voor de pagina;
- `WORKSHEETS_ENABLED=true` voor de server;
- daarnaast is `WORKSHEET_TOKEN_SECRET` nodig.

Standaard staan beide flags uit. De aanvraag stuurt een melding naar Iepe en
een ontvangstbevestiging naar de koper. Er worden nog geen bestanden
automatisch meegestuurd; Iepe bepaalt de verstrekking en voorwaarden.

## Techniek en kwaliteit

- Nieuwe gedeelde datumhelpers in `src/shared/commerce.ts`.
- Nieuwe contentmodellen: `circle.ts`, `news.ts`, `news.json` en
  `worksheetRequest.ts`.
- Nieuwe serverfuncties: `worksheet-request.ts` en `worksheet-token.ts`.
- Bijgewerkte contentcheck, sitemap, redirects, `index.html`, `.env.example`
  en juridische teksten.
- Eén H1 per pagina, zichtbare focus, toetsenbordbediening, bestaande
  reductie van beweging en bestaande mobiele navigatie blijven intact.
- Analytics: bestaande `order_click`, `checkout_start` en `purchase`-events
  blijven; `contact_submit` blijft; `worksheet_request` is toegevoegd.

## Gecontroleerd

- `pnpm content:check`
- `pnpm typecheck`
- `pnpm lint`
- `pnpm exec vitest run` (14 tests)
- `pnpm build`
- Handmatige route: Home → Het boek → Bestellen → Bevestiging, plus Contact,
  Wat anderen zeggen, In het nieuws, Over Iepe en de oude redirects.
- Mobiele navigatie en de belangrijkste toetsenbordstappen.

## Nog nodig voor publicatie

- Drie goedgekeurde citaten voor de homepage en Wat anderen zeggen.
- Minimaal één echt nieuwsbericht en toegang tot Pages CMS.
- Definitieve prijs, ISBN, uitvoering, pagina-aantal, omslag en foto's.
- Goedkeuring van Iepe voor de werkbladen en de voorwaarden.
- Productieomgeving: DNS, mail, Mollie, orderopslag en deploy.
