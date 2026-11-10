# Changelog website — 10 november 2026

Korte oplevering van de aanpassing op basis van de instructie van 10 november
2026. Uitgangspunt was de bestaande site: niets opnieuw ontworpen, wel
ingekort, verplaatst en per pagina één taak gegeven.

## Behoud

- De rustige kleuren, typografie, het papier-motief en de bestaande
  componentopbouw.
- De boekpresentatie met de 3D-omslag en de platte omslag als fallback.
- De zandloper en de Cirkel van Impact als de twee belangrijkste beelden.
- De bestaande bestelroute met Mollie, demo-modus, orderstatus en
  bevestigingsmail.
- De contact- en ervaringenformulieren met validatie, honeypot,
  tijdscontrole en optionele Turnstile.
- De juridische pagina's, analytics, sitemap, structured data en 404-pagina.
- De contentconfiguratie: prijs, btw, levertijd en werkbladen blijven op één
  plek staan.

## Verwijderd

- Zelfstandige pagina's en routes: `/de-cirkel`, `/werkbladen`,
  `/voor-teams` en `/reviews`.
- Componenten die alleen die pagina's gebruikten: `WhyBook`,
  `PracticeStories`, `DoubleImpact`, `WhatYouGet`, `TeamCta`,
  `ExperienceTeaser` en `WorksheetsTeaser`.
- Contentbestanden `circle.ts`, `practice.ts` en `teams.ts`.
- De tweede menustructuur en de losse "Voor teams"-link.

## Verplaatst

- Werkbladen: van een hoofdroute naar `De aanpak` (§7), met anker
  `#werkbladen`.
- Teams en sessies: naar `De aanpak` (§8), `Over Iepe` (§6) en `Contact`
  (§3).
- Reacties: naar `Het boek` (§6), met anker `#reacties`. De homepage toont ze
  alleen als er drie goedgekeurde citaten zijn.
- Boekinformatie, opbouw, inkijk en FAQ: naar `Het boek`.
- Uitgebreide modeluitleg: naar `De aanpak`.
- Het ervaringenformulier blijft bestaan als secundaire route vanaf
  `Het boek`; het staat niet in het menu of de footer.

## Nieuw

- `De aanpak` als verdiepende pagina met acht secties: vastlopen, de Cirkel,
  de zes onderdelen, beslissen als as, de wissel, de impactloop, werkbladen en
  met een team aan de slag.
- Home als korte route: herkenning, kerninzicht, Cirkel in één oogopslag,
  praktisch gebruik, reacties, kort over Iepe en bestellen.
- `CoreInsight`, `PracticalUse` en `SessionsBlock` als herbruikbare secties.
- Eén vaste contactonderwerpenlijst: Vraag over het boek, Meerdere boeken,
  Lezing of presentatie, Werksessie, Anders.
- Echte 301-redirects in `netlify.toml` en client-side doorverwijzingen in de
  app.
- Contentcheck op de nieuwe routes, de zes onderdelen, de vaste vragen, de
  wisseltoets en de contactonderwerpen.

## Aangepast

- Hoofdnavigatie: Home, Het boek, De aanpak, Over Iepe, Contact en de vaste
  knop Bestel het boek.
- Footer: compact, met dezelfde vijf pagina's, bestellen, contact en
  juridische links.
- Home, Het boek, Over Iepe en Contact: nieuwe sectiestructuur volgens de
  sitemap van 10 november.
- Bestellen: bestaande flow behouden. Prijs, btw, verzendkosten, levertijd en
  aantal staan vóór de betaalstap. De link naar de oude teampagina wijst nu
  naar Contact.
- SEO: nieuwe titels en beschrijvingen, bijgewerkte sitemap en metadata.
- `docs/WIJZIGPLAN-2026-11.md` bevat de mapping en het wijzigingsplan per
  pagina.

## Nog aan te leveren door Iepe

- Definitieve boekprijs, verzendkosten en levertijd ter controle.
- Productspecificaties: pagina-aantal, formaat, uitvoering en ISBN.
- Definitieve omslag, portretfoto en sfeerbeelden.
- Vijf tot acht inkijkpagina's.
- Minimaal één echt werkblad als PDF, daarna de overige bestanden.
- Goedgekeurde lezerscitaten met naam en functie.
- KvK, btw-id, vestigingsadres en definitieve contactgegevens.
- Juridische controle van privacy en voorwaarden.

Zolang deze gegevens ontbreken, toont de site een eerlijke placeholder of
helemaal geen knop. Er is geen prijs, citaat, ISBN, levertijd of
bedrijfsgegeven verzonnen.
