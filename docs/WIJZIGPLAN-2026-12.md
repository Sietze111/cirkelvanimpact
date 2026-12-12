# Wijzigingsplan website — december 2026

Dit plan hoort bij de definitieve aanpassingsopdracht van december 2026. De
bestaande site blijft het uitgangspunt: kleuren, typografie, beeldtaal,
componenten, checkout en contactflow blijven staan. De wijziging zit in inhoud,
navigatie en bezoekersroute: de site maakt nieuwsgierig naar het boek, in plaats
van het boek alvast uit te leggen.

## 1. Uitgangspunten

- De bezoeker herkent eerst een situatie, begrijpt daarna dat het boek kan
  helpen, krijgt vertrouwen en kan dan bestellen of contact opnemen.
- De Cirkel wordt op de site alleen kort aangekondigd. De uitleg staat in het
  boek.
- Eén H1 per pagina, een logische kopstructuur en één primaire actie per blok.
- Geen verzonnen citaten, resultaten, ISBN, specificaties, prijzen of
  leverbeloftes.
- De site blijft werken zonder JavaScript-fout, met toetsenbord en op mobiel.

## 2. Mapping: bestaand onderdeel → actie

| Bestaand onderdeel | Actie | Nieuwe plek |
| --- | --- | --- |
| Home Hero | Vervangen door nieuwe opening | Home §1 |
| Home ForWhom | Inkorten tot drie situaties | Home §2 |
| Home CoreInsight | Verwijderen | — |
| Home CircleStrip | Verwijderen | — |
| Home PracticalUse | Vervangen door "Eerder zien waar het vastloopt" | Home §3 |
| Home ReviewsTeaser | Behhouden, nieuwe titel en link | Home §4 |
| Home AboutIepe | Inkorten met vaste tekst | Home §5 |
| Home FinalCta | Vervangen door bestelblok met omslag | Home §6 |
| De aanpak-pagina | Verwijderen | — |
| De Cirkel-pagina | Verwijderen; alleen één beeld op Het boek | Het boek §4 |
| Werkbladen-pagina en -overzicht | Verwijderen uit de openbare site | Mailroute na bestelling |
| Voor teams-pagina | Verwijderen; contact loopt via Contact | Contact |
| Reviews-pagina | Vervangen door Wat anderen zeggen | `/wat-anderen-zeggen` |
| Ervaringen-pagina | Verwijderen; oude link verwijst naar Wat anderen zeggen | `/wat-anderen-zeggen` |
| BookPage | Herstructureren naar zeven blokken | Het boek |
| AboutPage | Herstructureren naar drie blokken | Over Iepe |
| ContactPage | Inkorten en nieuwe onderwerpen | Contact |
| CheckoutPage | Pre-orderduiding toevoegen | Bestellen |
| ThankYouPage en orderbevestiging | Pre-orderdatums toevoegen | Bevestiging |
| Header en footer | Nieuwe navigatie en pre-orderregel | Alle pagina's |
| Sitemap, SEO en contentcheck | Bijwerken op nieuwe routes | — |

## 3. Nieuwe routekaart

| Route | Pagina | Primaire actie |
| --- | --- | --- |
| `/` | Home | Bestel het boek |
| `/het-boek` | Het boek | Bestel het boek |
| `/wat-anderen-zeggen` | Wat anderen zeggen | Bestel het boek |
| `/in-het-nieuws` | In het nieuws (verborgen zonder inhoud) | Bestel het boek |
| `/over-iepe` | Over Iepe | Neem contact op |
| `/contact` | Contact | Verstuur bericht |
| `/bestellen` | Bestellen | Bestelling afronden |
| `/bestellen/bedankt` | Bevestiging | — |
| `/werkbladen/aanvragen` | Werkbladen aanvragen (nog niet actief) | Vraag de werkbladen aan |

Oude routes:

- `/de-aanpak`, `/de-methode` en `/de-cirkel` → `/het-boek#de-cirkel` (301)
- `/werkbladen` en `/impactscan` → `/het-boek` (301)
- `/voor-teams` → `/contact?subject=Werksessie%20met%20een%20team` (301)
- `/reviews` en `/ervaringen` → `/wat-anderen-zeggen` (301)

## 4. Planning per pagina

### Home — maximaal zes blokken

1. Opening met titel, ondertitel, hoofdkop, vaste tekst, boekomslag en
   bestelknop. Geen modelafbeelding.
2. "Herken je dit?" met drie situaties en de afsluiting "Dan is dit boek
   misschien iets voor jou." Geen knop.
3. "Eerder zien waar het vastloopt" met vijf opbrengsten en de knop
   "Bekijk het boek".
4. "Wat anderen zeggen" met maximaal drie goedgekeurde citaten en de knop
   "Lees meer reacties". Het blok verbergt zich zolang er geen citaten zijn.
5. "Over Iepe" met de vaste tekst, een echte portretfoto en de knop
   "Meer over Iepe".
6. "Bestel het boek" met omslag, titel, ondertitel, prijs, verwachte
   leverdatum en bestelknop.

### Het boek — zeven blokken

1. "De wereld heeft geen gebrek aan modellen." met de vaste tekst en omslag.
2. "Voor wie is dit boek?" met de doelgroep en de afsluiting over niet overal
   de baas zijn.
3. "Wat vind je in het boek?" met Herkennen, Begrijpen en Verder komen.
4. "Een glimp van de Cirkel" met één beeld en drie korte zinnen. Geen
   klikbare onderdelen, patroonwoorden, bewijsstukken of stappenplan.
5. "Blader door het boek" met een eerlijke melding zolang de inkijkpagina's
   ontbreken.
6. "Praktische boekinformatie" met alleen bevestigde gegevens en een
   zichtbare status voor gegevens die nog volgen.
7. "Bestellen" met omslag, prijs, verwachte leverdatum en bestelknop.

### Wat anderen zeggen — vijf blokken

1. Introductie met de vaste tekst.
2. Meelezers aan het woord; alleen echte, goedgekeurde citaten.
3. Reacties van lezers; gereserveerd en verborgen tot er echte reacties zijn.
4. Het boek in de praktijk; gereserveerd en verborgen tot er echte
   ervaringen zijn.
5. Bestellen.

### In het nieuws — voorbereid, verborgen in het menu

1. Introductie met de vaste tekst.
2. Laatste nieuws in omgekeerde chronologische volgorde.
3. Artikelen en interviews, met de oorspronkelijke bron.
4. Lezingen en presentaties.
5. Bestellen.

De pagina verschijnt pas in het menu en de sitemap zodra er een gepubliceerd
bericht is. Beheer loopt via `src/content/news.json` en de Pages CMS-configuratie
in `.pages.yml`.

### Over Iepe — drie blokken

1. "Ik ben Iepe Soet" met de vaste tekst en een echt portret.
2. "Van flap naar boek" met de vaste tekst.
3. "Lezingen en werksessies" met de vaste tekst en de knop "Neem contact op".

### Contact

Titel "Heb je een vraag over het boek?", de vaste intro, een formulier met
naam, e-mailadres, onderwerp en bericht. Organisatie en telefoon zijn optioneel.
De onderwerpen zijn: Vraag over het boek, Meerdere boeken bestellen, Lezing of
presentatie, Werksessie met een team en Anders. Na verzenden volgt een
ontvangstbevestiging.

### Bestellen

De bestaande checkout blijft. De site toont vanaf 20 december 2026 pre-orders.
De presentatie is op 1 februari 2027; de verwachte verzending start op
2 februari 2027. Besteldatum, presentatiedatum en verwachte verzenddatum staan
los van elkaar in de checkout, op de bedanktpagina en in de bevestigingsmail.
Meerdere exemplaren blijven mogelijk tot het bestaande maximum; voor grotere
aantallen verwijst de pagina naar Contact.

### Werkbladen

De openbare werkbladenpagina's, overzichten en downloadknoppen verdwijnen. Na
een bestelling kan de bevestigingsmail een aanvraagknop bevatten. Die route
werkt met een ondertekende link, hergebruikt naam, e-mailadres en ordernummer
en is technisch uitgeschakeld tot Iepe de verstrekking en voorwaarden heeft
goedgekeurd.

## 5. Openstaande gegevens

Deze punten blokkeren de build niet, maar wel de definitieve publicatie van het
betreffende onderdeel:

- drie goedgekeurde citaten voor de homepage;
- minimaal één echt nieuwsbericht;
- definitieve prijs, ISBN, uitvoering en pagina-aantal;
- definitieve omslag, portretfoto en werkfoto;
- goedkeuring van de werkbladenroute en de voorwaarden;
- KvK, btw-id en vestigingsadres.

## 6. Changelog

De definitieve oplevering staat in
[CHANGELOG-2026-12.md](CHANGELOG-2026-12.md).
