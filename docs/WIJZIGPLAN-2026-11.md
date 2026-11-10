# Wijzigingsplan website — 10 november 2026

Dit plan hoort bij de nieuwe bouwinstructie van 10 november 2026. Uitgangspunt
is de bestaande site: rustige vorm, boekpresentatie, zandloper en Cirkel blijven.
De opdracht is niet opnieuw bouwen, maar inkorten, verplaatsen en elke pagina
één taak geven.

## 1. Uitgangspunten

- De site legt het boek niet volledig uit. De site laat de juiste bezoeker
  herkennen, begrijpen en kiezen.
- Home is een routekaart, geen samenvatting van alle pagina's.
- De aanpak is de verdiepende pagina. Werkbladen horen daaronder, niet in het
  hoofdmenu.
- Het boek is het centrale product. Boekinformatie, inkijk, reacties en FAQ
  staan bij Het boek.
- Per pagina één primaire actie. Per sectie maximaal één opvallende knop.
- Geen verzonnen prijs, citaat, ISBN, levertijd of bedrijfsgegeven.

## 2. Mapping: bestaand onderdeel → actie

| Bestaand onderdeel | Actie | Nieuwe plek |
| --- | --- | --- |
| Home Hero | Inkorten, nieuwe kop | Home §1 |
| Home ForWhom | Terug naar drie situaties, knop weg | Home §2 |
| Home WhyBook | Inkorten, verplaatsen | Home §3 en De aanpak §1 |
| Home DoubleImpact | Verplaatsen | De aanpak §1 |
| Home CircleStrip | Behhouden, inkorten | Home §4 |
| Home WhatYouGet | Verplaatsen | Het boek §3 |
| Home PracticeStories | Verwijderen; boekfeit blijft in Het boek | — |
| Home WorksheetsTeaser | Vervangen door praktisch gebruik | Home §5 |
| Home TeamCta | Verplaatsen | De aanpak §8, Over Iepe §6, Contact §3 |
| Home ExperienceTeaser | Verwijderen; ervaringenformulier blijft secundair | Het boek §6 |
| Home ReviewsTeaser | Behhouden, nieuwe titel | Home §6 en Het boek §6 |
| Home AboutIepe | Inkorten | Home §7 |
| Home FinalCta | Behhouden, inkorten | Home §8 en Het boek §8 |
| De Cirkel-pagina | Hernoemen en uitbouwen | De aanpak |
| Werkbladen-pagina | Opheffen; inhoud naar De aanpak | De aanpak §7 |
| Voor teams-pagina | Opheffen; inhoud naar De aanpak, Over Iepe en Contact | De aanpak §8, Over Iepe §6, Contact §3 |
| Reviews-pagina | Opheffen; reacties naar Het boek | Het boek §6 |
| Ervaringen-pagina | Secundair houden, niet in menu | Link vanaf Het boek |
| BookPage | Herstructureren naar acht secties | Het boek |
| AboutPage | Herstructureren naar zes secties | Over Iepe |
| ContactPage | Herstructureren naar vijf secties | Contact |
| CheckoutPage | Lichte aanscherping, bestaande flow houden | Bestellen |
| Header/Footer | Compacte navigatie en praktische footer | Alle pagina's |

## 3. Nieuwe routekaart

| Route | Pagina | Primaire actie |
| --- | --- | --- |
| `/` | Home | Bestel het boek |
| `/het-boek` | Het boek | Bestel het boek |
| `/de-aanpak` | De aanpak | Bespreek de mogelijkheden |
| `/over-iepe` | Over Iepe | Neem contact op |
| `/contact` | Contact | Verstuur bericht |
| `/bestellen` | Bestellen | Bestelling afronden |
| `/ervaringen` | Ervaringen (secundair) | Deel je ervaring |

Oude routes:

- `/de-cirkel` → `/de-aanpak` (301)
- `/de-methode` → `/de-aanpak` (301)
- `/werkbladen` → `/de-aanpak#werkbladen` (301)
- `/voor-teams` → `/de-aanpak#met-een-team` (301)
- `/reviews` → `/het-boek#reacties` (301)

## 4. Planning per pagina

### Home

1. Hero met vaste kop en maximaal 45 woorden ondersteuning.
2. Herkenning met drie situaties, zonder knop.
3. Kerninzicht met zandloper en de wisseltoets.
4. Cirkel in één oogopslag met zes labels en Beslissen als as.
5. Praktisch gebruik in drie stappen.
6. Drie goedgekeurde reacties; verborgen zolang die er niet zijn.
7. Kort Over Iepe.
8. Bestelblok met prijs en levertijd.
9. Compacte footer.

### Het boek

1. Geen nieuwe managementwaarheid.
2. Voor wie is dit boek?
3. Wat levert het je op?
4. De opbouw van het boek.
5. Blader door het boek; geen actieve knop zonder bestand.
6. Reacties van lezers; eerlijke lege staat zonder goedgekeurde citaten.
7. Veelgestelde vragen.
8. Bestel het boek.

### De aanpak

1. Waarom beweging vastloopt, met zandloper en impact twee kanten op.
2. De Cirkel van Impact.
3. De zes onderdelen.
4. Beslissen vormt de as.
5. De wissel: kan de volgende verder?
6. Zo gebruik je de Cirkel, met de impactloop.
7. Werkbladen en hulpmiddelen; alleen echte bestanden krijgen een knop.
8. Met een team aan de slag.

### Over Iepe

1. Liefde voor de mensen die het werk moeten doen.
2. Bijna veertig jaar praktijk.
3. Hoe de Cirkel ontstond.
4. Waar ik in geloof.
5. Waarom ik dit boek schreef.
6. Lezingen en werksessies.

### Contact

1. Stel je vraag.
2. Meerdere boeken bestellen.
3. Lezing of werksessie.
4. Kort contactformulier.
5. Contact- en bedrijfsgegevens.

### Bestellen

De bestaande checkout blijft. Prijs, verzending, levertijd en aantal staan
vóór de betaalstap. De link naar "Voor teams" verdwijnt; contact loopt via
Contact.

## 5. Bewuste keuzes

- **Reacties:** de sectie verschijnt alleen met echte, goedgekeurde citaten.
  Zonder citaten blijft de pagina eerlijk leeg; er worden geen quotes verzonnen.
- **Werkbladen:** de negen hulpmiddelen staan onder De aanpak. Zolang een PDF
  ontbreekt, is er geen actieve downloadknop.
- **Ervaringen:** het formulier blijft bestaan als secundaire route vanaf Het
  boek. Het staat niet in de hoofdnavigatie.
- **Voor teams:** de losse pagina verdwijnt. De inhoud komt terug bij De aanpak,
  Over Iepe en Contact.
- **Boekgegevens:** ondertitel, paginaaantal en ISBN blijven gemarkeerd als te
  controleren. Er worden geen nieuwe specificaties toegevoegd.
- **Bedrijfsgegevens:** KvK en btw-id blijven verborgen zolang ze niet zijn
  aangeleverd.

## 6. Changelog

De definitieve changelog staat in
[CHANGELOG-2026-11.md](CHANGELOG-2026-11.md).
