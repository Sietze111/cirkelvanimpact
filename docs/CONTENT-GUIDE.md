# Contentgids

Alle content staat in de repository. Aanpassen gaat via een tekstbestand, een
commit en een deploy. Er is geen CMS en er is geen zelfbedieningsomgeving.

## Waar staat wat?

| Bestand | Inhoud |
| --- | --- |
| `src/content/site.ts` | Naam, domein, e-mail, LinkedIn, KvK en btw-id |
| `src/content/navigation.ts` | Hoofdmenu, footer en juridische links |
| `src/content/home.ts` | Alle secties op de homepage |
| `src/content/product.ts` | Boekgegevens, inhoudsopgave, specificaties, FAQ |
| `src/content/circle.ts` | Zandloper, Cirkel, wissel, impactloop, bewijsstukken |
| `src/content/practice.ts` | Praktijkverhalen en korte citaten |
| `src/content/worksheets.ts` | Werkbladen, beschikbaarheid en downloads |
| `src/content/experiences.ts` | Ervaringenpagina, formulier en toestemming |
| `src/content/reviews.ts` | Reviews, zichtbaarheid en de lege staat |
| `src/content/about.ts` | Over Iepe |
| `src/content/teams.ts` | Voor teams |
| `src/content/contact.ts` | Contactteksten en onderwerpen |
| `src/content/seo.ts` | Titel, beschrijving en pad per pagina |
| `src/content/legal/*.ts` | Privacy, voorwaarden, levering en cookies |
| `src/shared/commerce.ts` | Prijs, btw, voorraad en bestelinstellingen |

## Spelregels voor de tekst

- Gebruik de boektaal: **zandloper**, **Cirkel van Impact**, **positioneren**,
  **vertalen**, **organiseren**, **realiseren**, **monitoren**, **ontwikkelen**,
  **beslissen als as**, **overgang**, **wissel**, **bewijsstuk**,
  **impactloop**, **eerste zwakke overgang**, **gerichte verbetering** en
  **beslisaanpak en besluitlog**.
- Gebruik **beslissen** altijd als as, met **beslisaanpak en besluitlog**.
- Houd de drie vaste vragen exact gelijk: **Wat zien we?**, **Wat betekent
  dat?** en **Welke keuze vraagt dit?**.
- Houd de wisseltoets exact gelijk: **Kan de volgende verantwoord verder, of
  moet die nog raden?**.
- Vermijd **eerste zwakke verbinding**, **eerste slechte wissel**,
  **ontbrekende schakel**, **plek waar het lekt**, **sturen als as**,
  **zes stappen** als lineaire route en **de methode** waar **De Cirkel**
  natuurlijker is.
- Geen verzonnen reviews, sterren, aantallen of klantnamen.
- Geen niet-bestaande claims over oplagen, bestsellers of prijzen.
- Houd de hero kort: één boodschap, één primaire actie, één secundaire route.
- Schrijf in gewoon Nederlands, in de je-vorm, zonder marketingholle frases.
- Prijs: **€ 30,00 inclusief 9% btw en verzending binnen Nederland**.

De contentcheck controleert automatisch op een aantal van deze punten:

```bash
pnpm content:check
```

## Prijs of voorraad wijzigen

De bron van waarheid is `src/shared/commerce.ts`.

```ts
export const commerce = {
  priceCents: 3000, // € 30,00
  vatRate: 9,
  stockStatus: 'in_stock', // of 'backorder' / 'out_of_stock'
  orderEnabled: true,
  maxQuantity: 10
}
```

Let op:

- `priceCents` is in centen.
- De serverfunctie gebruikt dezelfde constante; de client kan de prijs niet
  aanpassen.
- De teksten met `€ 30,00` staan op meerdere plekken. Pas ze aan en laat
  `pnpm content:check` daarna controleren.
- Bij `out_of_stock` wordt bestellen geblokkeerd en verschijnt de levertekst.
- Bij `backorder` blijft bestellen mogelijk, met een eerlijke mededeling.

## Reviews toevoegen

Voeg alleen een review toe als:

1. de quote echt van de persoon afkomstig is;
2. je toestemming hebt om naam, rol en quote te publiceren;
3. de rol en context kloppen.

Zet de review in `src/content/reviews.ts` en zet `consentConfirmed` op `true`.
Alleen reviews met `consentConfirmed: true` worden getoond. Met `showOnHome`
bepaal je of de quote ook op de homepage verschijnt.

Zolang er minder dan drie publieke reviews zijn, verbergt de homepage het
reviewblok, staat Reviews niet in het menu of de sitemap en verwijst `/reviews`
naar `/ervaringen`. Dat is bewust: een lege reviewpagina kost vertrouwen.

## Werkbladen toevoegen

1. Zet het PDF-bestand in `public/downloads/` met een leesbare Nederlandse naam.
2. Zet `file` in `src/content/worksheets.ts` op het pad vanaf de site-root,
   bijvoorbeeld `'/downloads/koerskaart.pdf'`.
3. Laat `format` staan of werk het bij.
4. Draai `pnpm content:check`. De check controleert of elk genoemd bestand
   werkelijk bestaat.

Zolang `file` op `null` staat, toont de pagina "Nog niet beschikbaar" en blijft
de downloadknop inactief. Verzin geen bestanden of paginaaantallen.

## Ervaringen

Het formulier op `/ervaringen` heeft gerichte velden: wat iemand anders is gaan
zien, waar de eerste zwakke overgang zat, wat er veranderde, waar de Cirkel
tekortschoot en of de ervaring anoniem, met naam of liever niet gepubliceerd
mag worden. De inzending gaat per e-mail via `server/experience.ts` naar
`CONTACT_TO_EMAIL`.

Pas de velden en teksten aan in `src/content/experiences.ts`. Voeg geen
opslag-, beveiligings- of bewaartermijnclaims toe zonder ze ook echt in te
richten.

## Nieuwe pagina toevoegen

1. Maak een component in `src/pages/`.
2. Voeg titel en beschrijving toe aan `src/content/seo.ts`.
3. Voeg de route toe in `src/components/App.tsx`.
4. Voeg de pagina toe aan `src/content/navigation.ts` als hij in het menu hoort.
5. Voeg de URL toe aan `public/sitemap.xml` als de pagina indexeerbaar is.
6. Draai `pnpm content:check`, `pnpm typecheck` en `pnpm lint`.

## Juridische teksten

De teksten in `src/content/legal/` zijn een zorgvuldige basis, maar geen
juridisch advies. Laat privacyverklaring en voorwaarden controleren voordat de
site live gaat. Werk ook de datum `updated` bij na iedere wijziging.

## Publiceren

```bash
git add .
git commit -m "Content: ..."
git push
```

Netlify bouwt en deployt automatisch. Controleer na de deploy de homepage,
`/bestellen` en het contactformulier.
