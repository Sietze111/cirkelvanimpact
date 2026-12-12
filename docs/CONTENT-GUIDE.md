# Contentgids

Alle content staat in de repository. De zichtbare teksten staan in
`src/content`. Aanpassen gaat via een tekstbestand, een commit en een deploy.
Voor nieuws is er een eenvoudige beheerroute via Pages CMS.

## Waar staat wat?

| Bestand | Inhoud |
| --- | --- |
| `src/content/site.ts` | Naam, domein, e-mail, LinkedIn, KvK en btw-id |
| `src/content/navigation.ts` | Hoofdmenu, footer en juridische links |
| `src/content/home.ts` | De zes blokken op de homepage |
| `src/content/product.ts` | Boekgegevens, doelgroep, inhoud, Cirkel-glimp, specs en FAQ-velden |
| `src/content/circle.ts` | Alleen het beeld en de labels van de Cirkel |
| `src/content/reviews.ts` | Goedgekeurde citaten, zichtbaarheid en lege staten |
| `src/content/news.json` | Nieuwsberichten; te beheren via `.pages.yml` |
| `src/content/news.ts` | Nieuwslogica, koppen en lege staten |
| `src/content/about.ts` | Over Iepe |
| `src/content/contact.ts` | Contactteksten en onderwerpen |
| `src/content/worksheetRequest.ts` | Verborgen werkbladaanvraag en flag |
| `src/content/seo.ts` | Titel, beschrijving en pad per pagina |
| `src/content/legal/*.ts` | Privacy, voorwaarden, levering en cookies |

## Vaste regels

- Gebruik alleen bevestigde boekgegevens. Zet ISBN, uitvoering en
  pagina-aantal niet als feit neer zolang ze niet definitief zijn.
- Voeg nooit verzonnen citaten, namen, sterren of resultaten toe.
- Een citaat komt pas in `reviews.ts` als de spreker expliciet toestemming
  heeft gegeven. Zet dan `consentConfirmed: true`.
- De homepage toont maximaal drie citaten met `showOnHome: true`.
- De Cirkel wordt op de site alleen kort aangekondigd. Geen zesdelige uitleg,
  patroonwoorden, bewijsstukken of stappenplan.
- De werkbladen zijn niet openbaar. De aanvraagroute staat standaard uit.

## Nieuws beheren

1. Open Pages CMS voor deze repository.
2. Kies **In het nieuws**.
3. Voeg een bericht toe met een unieke sleutel, datum, titel, korte tekst en
   soort (nieuws, artikel of lezing).
4. Voeg optioneel een afbeelding, bron en link toe.
5. Zet **Gepubliceerd** pas aan als het bericht klaar is.

Zodra er één bericht gepubliceerd is, verschijnt **In het nieuws** in het menu
en wordt de pagina indexeerbaar. Zonder gepubliceerde berichten blijft de
pagina verborgen en `noindex`.

## Contactonderwerpen

De onderwerpen staan vast:

- Vraag over het boek
- Meerdere boeken bestellen
- Lezing of presentatie
- Werksessie met een team
- Anders

Pas ze alleen aan in overleg; de server en de contentcheck gaan uit van deze
lijst.

## Bestelgegevens

Prijs, btw, maximumaantal en de drie pre-orderdatums staan op één plek:
`src/shared/commerce.ts`.

- Bestellen kan vanaf 20 december 2026.
- De boekpresentatie is op 1 februari 2027.
- De verwachte verzending start op 2 februari 2027.

De checkout, bedanktpagina, bevestigingsmail en structured data lezen deze
waarden. Pas ze daarom alleen in `commerce.ts` aan.

## Werkbladen

De aanvraagroute is technisch voorbereid maar uitgeschakeld. Activeren kan pas
na goedkeuring van Iepe:

1. Zet `VITE_WORKSHEETS_ENABLED=true`.
2. Zet `WORKSHEETS_ENABLED=true`.
3. Stel `WORKSHEET_TOKEN_SECRET` in met een lange willekeurige waarde.

De bevestigingsmail krijgt dan een persoonlijke knop. De aanvraag hergebruikt
naam, e-mailadres en ordernummer en stuurt een melding naar Iepe.

## Controleren

Draai voor een commit:

```bash
pnpm content:check
pnpm typecheck
pnpm lint
pnpm exec vitest run
pnpm build
```

De contentcheck waarschuwt bij onbekende interne links, oude routes,
onbevestigde boekgegevens en verboden terminologie.
