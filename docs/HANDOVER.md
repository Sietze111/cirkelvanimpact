# Overdracht en livegang

## Stand van zaken

De site is gebouwd en lokaal getest. De decemberaanpassing is doorgevoerd:
de site brengt de bezoeker van herkenning naar vertrouwen en bestellen, zonder
het boek op de site uit te leggen. Livegang vraagt nog om externe accounts,
echte beelden, goedgekeurde citaten en een paar expliciete beslissingen.

Het volledige, gefaseerde stappenplan staat in
[LAUNCHPLAN.md](LAUNCHPLAN.md). De inhoudelijke wijziging staat in
[WIJZIGPLAN-2026-12.md](WIJZIGPLAN-2026-12.md) en
[CHANGELOG-2026-12.md](CHANGELOG-2026-12.md).

## Wat er staat

- Pagina's: home, het boek, wat anderen zeggen, in het nieuws, over Iepe,
  contact, bestellen, bedankt, juridisch en 404.
- Hoofdmenu: Home · Het boek · Wat anderen zeggen · In het nieuws · Over Iepe ·
  Contact, met een bestelknop. In het nieuws verschijnt pas na het eerste
  gepubliceerde bericht.
- Oude routes verwijzen zowel in de client als via Netlify permanent door:

  | Oud | Nieuw |
  | --- | --- |
  | `/de-aanpak`, `/de-methode`, `/de-cirkel` | `/het-boek#de-cirkel` |
  | `/werkbladen`, `/impactscan`, `/de-impactscan` | `/het-boek` |
  | `/voor-teams` | `/contact?subject=Werksessie%20met%20een%20team` |
  | `/reviews`, `/ervaringen` | `/wat-anderen-zeggen` |

- Bestelpagina met hoeveelheid, adres, zakelijke gegevens, voorwaarden en
  iDEAL via Mollie. Het boek staat als pre-order.
- Bedanktpagina met demo- en live-status, inclusief het opvragen van de
  betaalstatus en de drie orderdatums.
- Contactformulier met validatie, honeypot, tijdscontrole en optionele
  Cloudflare Turnstile.
- Verborgen werkbladaanvraag na aankoop, met een ondertekende link. Standaard
  uitgeschakeld.
- Juridische pagina's: privacy, voorwaarden, levering en retour, cookies.
- 404-pagina, sitemap, robots.txt, canonical URLs, Open Graph en JSON-LD.
- 3D-boekomslag in de hero en op de boekpagina, met de platte omslag als
  fallback.
- Plausible Analytics zonder cookies, plus order- en contactevents.

## Content en beheer

- Alle zichtbare content staat in `src/content`. Zie
  [CONTENT-GUIDE.md](CONTENT-GUIDE.md).
- Nieuws staat in `src/content/news.json` en is te beheren met Pages CMS via
  `.pages.yml`.
- De Cirkel staat als één beeld op Het boek. Er is geen zesdelige uitleg,
  patroonwoorden, bewijsstukken of stappenplan meer.
- Er zijn geen openbare werkbladen of downloads.
- `reviews` is leeg. De homepage verbergt het reactieblok en Wat anderen zeggen
  toont een eerlijke lege staat per sectie.

## Wat nog ontbreekt of bevestigd moet worden

| Onderdeel | Status |
| --- | --- |
| Citaten | Nog geen goedgekeurde citaten met toestemming. |
| Nieuws | Nog geen gepubliceerd bericht en nog geen Pages CMS-toegang. |
| Boekgegevens | Prijs, ISBN, uitvoering en pagina-aantal nog bevestigen. |
| Beeld | Omslag, portret en werkfoto zijn nog placeholders. |
| Werkbladen | Verstrekking en voorwaarden nog goedkeuren. |
| Bedrijfsgegevens | KvK, btw-id en vestigingsadres nog invullen. |
| Productie | DNS, mail, Mollie, orderopslag en deploy nog regelen. |

Plaats geen verzonnen citaat, resultaat, ISBN, uitvoering, pagina-aantal,
prijs of levertijd ter vervanging.

## Routes en serverfuncties

| Route of functie | Doel |
| --- | --- |
| `/` | Home met zes blokken |
| `/het-boek` | Boek met zeven blokken |
| `/wat-anderen-zeggen` | Meningen en gereserveerde secties |
| `/in-het-nieuws` | Nieuws, verborgen zonder publicatie |
| `/over-iepe` | Drie blokken over Iepe |
| `/contact` | Vraag over het boek |
| `/bestellen` | Pre-order checkout |
| `/bestellen/bedankt` | Bevestiging en betaalstatus |
| `/werkbladen/aanvragen` | Verborgen aanvraag, alleen met flags |
| `/api/checkout` | Mollie-betaling starten |
| `/api/order-status` | Betaalstatus opvragen |
| `/api/mollie-webhook` | Betaling verwerken en mailen |
| `/api/contact` | Contactbericht versturen |
| `/api/worksheet-request` | Werkbladaanvraag verwerken |

## Omgevingsvariabelen

| Variabele | Verplicht | Toelichting |
| --- | --- | --- |
| `MOLLIE_API_KEY` | Ja | Live of test sleutel voor betalingen |
| `SITE_URL` | Ja | `https://www.cirkelvanimpact.nl`, zonder slash |
| `RESEND_API_KEY` | Ja | Orderbevestigingen, contact en werkbladen |
| `CONTACT_FROM_EMAIL` | Ja | Geverifieerde afzender in Resend |
| `CONTACT_TO_EMAIL` | Ja | Ontvanger van contactberichten |
| `ORDER_NOTIFICATION_EMAIL` | Nee | Aparte ontvanger voor orders |
| `TURNSTILE_SECRET_KEY` | Nee | Servercontrole voor het contactformulier |
| `VITE_TURNSTILE_SITE_KEY` | Nee | Publieke Turnstile-sleutel |
| `VITE_PLAUSIBLE_DOMAIN` | Nee | Analytics; leeg laat analytics uit |
| `VITE_BASE_PATH` | Nee | `/cirkelvanimpact/` voor GitHub Pages |
| `VITE_DEMO_CHECKOUT` | Nee | `true` forceert de demo |
| `VITE_USE_REAL_CHECKOUT` | Nee | `true` gebruikt de echte checkout lokaal |
| `VITE_USE_REAL_CONTACT` | Nee | `true` gebruikt het echte contact endpoint lokaal |
| `VITE_WORKSHEETS_ENABLED` | Nee | `true` toont de werkbladaanvraag |
| `WORKSHEETS_ENABLED` | Nee | `true` schakelt de serverroute in |
| `WORKSHEET_TOKEN_SECRET` | Nee | Ondertekent de persoonlijke aanvraaglinks |

Zie `.env.example` voor de volledige lijst.

## Mollie, mail en orders

1. Maak een Mollie-account en haal de API-sleutel op.
2. Zet de webhook in Mollie op
   `https://www.cirkelvanimpact.nl/api/mollie-webhook`.
3. Zorg dat `SITE_URL` klopt; de redirect gaat naar
   `/bestellen/bedankt`.
4. Verifieer het afzenderdomein bij Resend en zet `CONTACT_FROM_EMAIL`.
5. Test met een Mollie-testbetaling en controleer de bevestigingsmail.
6. Zonder `RESEND_API_KEY` werkt de checkout, maar worden er geen mails
   verstuurd. Dat is alleen voor previews bedoeld.

## Werkbladen

De aanvraagroute is bewust uit. Activeren pas na goedkeuring van Iepe:

1. Zet `VITE_WORKSHEETS_ENABLED=true`.
2. Zet `WORKSHEETS_ENABLED=true`.
3. Stel `WORKSHEET_TOKEN_SECRET` in met een lange willekeurige waarde.

De bevestigingsmail krijgt dan een persoonlijke knop. De aanvraag hergebruikt
naam, e-mailadres en ordernummer, meldt de aanvraag bij Iepe en stuurt de koper
een ontvangstbevestiging. Er worden nog geen bestanden automatisch
meegestuurd.

## Controleren voor een deploy

```bash
pnpm content:check
pnpm typecheck
pnpm lint
pnpm exec vitest run
pnpm build
```

De build maakt ook `dist/404.html` en `.nojekyll` aan voor GitHub Pages.

## Go-live checklist

- [ ] Echte omslag, portretfoto en werkfoto geplaatst.
- [ ] Prijs, ISBN, uitvoering en pagina-aantal bevestigd.
- [ ] Minimaal drie goedgekeurde citaten toegevoegd, of de lege staten
      geaccepteerd.
- [ ] Minimaal één nieuwsbericht gepubliceerd en Pages CMS getest.
- [ ] KvK, btw-id en vestigingsadres ingevuld.
- [ ] Juridische teksten gecontroleerd op de definitieve werkbladaanpak.
- [ ] `pnpm content:check`, `typecheck`, `lint`, tests en build groen.
- [ ] Home → Het boek → Bestellen → Bevestiging op mobiel en desktop getest.
- [ ] Contactformulier echt verstuurd en ontvangen.
- [ ] Oude routes geven op productie een 301 naar de juiste pagina.
- [ ] Mollie-testbetaling en bevestigingsmail gecontroleerd.
- [ ] Sitemap bevat geen verborgen of juridische ruis die niet hoort.
- [ ] Plausible ontvangt paginaviews en de order- en contactevents.
- [ ] 404-pagina werkt en de site werkt met toetsenbord.

## Bekende beperkingen

- **Meta-tags per pagina** worden client-side gezet. Google voert JavaScript
  uit, maar sommige social crawlers doen dat niet. Voor perfecte previews per
  pagina is prerendering of een statische generator nodig.
- **Geen reviews.** Bewust, tot er echte citaten met toestemming zijn.
- **Nieuws verborgen.** Bewust, tot het eerste echte bericht klaar is.
- **Werkbladen uit.** Bewust, tot Iepe de verstrekking en voorwaarden
  goedkeurt.
- **Orderopslag.** De huidige flow vertrouwt op Mollie-metadata en e-mail. Voor
  een echte administratie is een orderbestemming of database nodig.
