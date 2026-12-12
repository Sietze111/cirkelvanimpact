#!/usr/bin/env node
/**
 * Lightweight content checks that run without a TypeScript toolchain.
 * They catch the mistakes that are easy to make when copy and prices live in
 * code: broken internal links, old routes, unconfirmed book data and
 * terminology that we deliberately avoid.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const failures = []
const warnings = []

const read = (path) => readFileSync(join(root, path), 'utf8')
const exists = (path) => existsSync(join(root, path))

const required = [
  'src/content/site.ts',
  'src/content/navigation.ts',
  'src/content/home.ts',
  'src/content/product.ts',
  'src/content/circle.ts',
  'src/content/news.json',
  'src/content/news.ts',
  'src/content/worksheetRequest.ts',
  'src/content/reviews.ts',
  'src/content/about.ts',
  'src/content/contact.ts',
  'src/content/seo.ts',
  'src/content/legal/privacy.ts',
  'src/content/legal/terms.ts',
  'src/content/legal/delivery.ts',
  'src/content/legal/cookies.ts',
  'server/worksheet-request.ts',
  'server/worksheet-token.ts',
  'public/images/book-cover.svg',
  'public/images/portrait-iepe.svg',
  'public/images/paper-detail.svg',
  'public/images/og-default.jpg',
  'public/apple-touch-icon.png',
  'public/favicon.svg'
]

for (const path of required) {
  if (!exists(path)) failures.push(`Ontbrekend bestand: ${path}`)
}

const routes = new Set([
  '/',
  '/het-boek',
  '/wat-anderen-zeggen',
  '/in-het-nieuws',
  '/over-iepe',
  '/contact',
  '/bestellen',
  '/bestellen/bedankt',
  '/werkbladen/aanvragen',
  '/privacy',
  '/voorwaarden',
  '/levering-en-retour',
  '/cookies'
])

const sourceFiles = readdirSync(join(root, 'src'), { recursive: true })
  .filter((file) => /\.(ts|tsx)$/.test(file))
  .map((file) => join('src', file))

const normalise = (value) => {
  const clean = value.split('?')[0].split('#')[0]
  return clean === '' ? '/' : clean
}

const linkPattern = /\b(?:to|href)=["'](\/[^"']*)["']/g
const navPattern = /\bto:\s*['"](\/[^'"]*)['"]/g

for (const file of sourceFiles) {
  if (file.endsWith('.test.ts') || file.endsWith('.test.tsx')) continue
  const text = read(file)

  for (const match of text.matchAll(linkPattern)) {
    const target = normalise(match[1])
    if (!routes.has(target)) {
      failures.push(
        `Onbekende interne link ${match[1]} in ${file.split(sep).join('/')}`
      )
    }
  }

  for (const match of text.matchAll(navPattern)) {
    const target = normalise(match[1])
    if (!routes.has(target)) {
      failures.push(
        `Onbekende navigatielink ${match[1]} in ${file.split(sep).join('/')}`
      )
    }
  }
}

const contentFiles = sourceFiles.filter((file) =>
  file.includes(`${sep}content${sep}`)
)
const forbidden = [
  'stuurbeeld',
  'sturen als as',
  'eerste zwakke verbinding',
  'eerste slechte wissel',
  'ontbrekende schakel',
  'plek waar het lekt',
  'zes stappen',
  'de methode',
  'reflecteren als zesde stap',
  'zesde stap: reflecteren',
  'lees meer',
  'lorem ipsum',
  'TODO',
  'FIXME'
]

for (const file of contentFiles) {
  const text = read(file)
  const lower = text.toLowerCase()
  for (const term of forbidden) {
    if (lower.includes(term.toLowerCase())) {
      failures.push(`Vermijd "${term}" in ${file.split(sep).join('/')}`)
    }
  }
}

for (const file of sourceFiles) {
  if (file.endsWith('.test.ts') || file.endsWith('.test.tsx')) continue
  const text = read(file).toLowerCase()
  for (const stale of [
    'binnen twee werkdagen verzonden',
    'binnen 2 werkdagen verzonden',
    'versturen je boek binnen twee werkdagen',
    'versturen we het boek binnen twee werkdagen',
    'op voorraad — verzending'
  ]) {
    if (text.includes(stale)) {
      failures.push(
        `Oude levertijd of voorraadtekst "${stale}" in ${file
          .split(sep)
          .join('/')}.`
      )
    }
  }
}

const homeContent = read('src/content/home.ts')
for (const fixed of [
  'Goede mensen. Mooie ambities. En toch loopt het niet.',
  'Herken je dit?',
  'Eerder zien waar het vastloopt',
  'Dan is dit boek misschien iets voor jou.'
]) {
  if (!homeContent.includes(fixed)) {
    failures.push(`De vaste homecopy ontbreekt: "${fixed}".`)
  }
}

const productContent = read('src/content/product.ts')
const bookPageContent = read('src/pages/BookPage.tsx')
const bookCopy = `${productContent}\n${bookPageContent}`
for (const fixed of [
  'De wereld heeft geen gebrek aan modellen.',
  'Een glimp van de Cirkel',
  'Praktische boekinformatie',
  'Blader door het boek'
]) {
  if (!bookCopy.includes(fixed)) {
    failures.push(`De vaste boekcopy ontbreekt: "${fixed}".`)
  }
}

const contactContent = read('src/content/contact.ts')
for (const subject of [
  'Vraag over het boek',
  'Meerdere boeken bestellen',
  'Lezing of presentatie',
  'Werksessie met een team',
  'Anders'
]) {
  if (!contactContent.includes(`'${subject}'`)) {
    failures.push(
      `Het contactonderwerp "${subject}" ontbreekt in src/content/contact.ts.`
    )
  }
}
if (!contactContent.includes("title: 'Heb je een vraag over het boek?'")) {
  failures.push('De contacttitel "Heb je een vraag over het boek?" ontbreekt.')
}

const navigationContent = read('src/content/navigation.ts')
for (const item of [
  "label: 'Home'",
  "label: 'Het boek'",
  "label: 'Wat anderen zeggen'",
  "label: 'In het nieuws'",
  "label: 'Over Iepe'",
  "label: 'Contact'"
]) {
  if (!navigationContent.includes(item)) {
    failures.push(`De hoofdnavigatie mist ${item}.`)
  }
}

for (const retired of [
  'src/content/approach.ts',
  'src/content/worksheets.ts',
  'src/content/experiences.ts',
  'src/content/practice.ts',
  'src/content/teams.ts',
  'src/pages/ApproachPage.tsx',
  'src/pages/ExperiencesPage.tsx',
  'src/pages/CirclePage.tsx',
  'src/pages/WorksheetsPage.tsx',
  'src/pages/TeamsPage.tsx',
  'src/components/forms/ExperienceForm.tsx',
  'src/components/sections/CoreInsight.tsx',
  'src/components/sections/CircleStrip.tsx',
  'src/components/sections/PracticalUse.tsx',
  'src/components/sections/SessionsBlock.tsx',
  'src/components/sections/FinalCta.tsx',
  'src/components/media/HourglassDiagram.tsx',
  'src/components/media/ImpactLoopDiagram.tsx',
  'src/lib/experience.ts',
  'server/experience.ts'
]) {
  if (exists(retired)) {
    failures.push(`Verouderd bestand staat er nog: ${retired}`)
  }
}

if (exists('public/downloads')) {
  failures.push('De openbare map public/downloads staat er nog.')
}

const commerce = read('src/shared/commerce.ts')
if (!/priceCents:\s*3000\b/.test(commerce)) {
  failures.push('Prijs in src/shared/commerce.ts is niet 3000 cent (€ 30,00).')
}
if (!/vatRate:\s*9\b/.test(commerce)) {
  failures.push('Btw-tarief in src/shared/commerce.ts is niet 9%.')
}
if (!/stockStatus:\s*'preorder'/.test(commerce)) {
  failures.push('De boekstatus in src/shared/commerce.ts is niet preorder.')
}
for (const date of ['2026-12-20', '2027-02-01', '2027-02-02']) {
  if (!commerce.includes(date)) {
    failures.push(`De pre-orderdatum ${date} ontbreekt in commerce.ts.`)
  }
}

const pricePattern = /€\s?(\d{1,4}[.,]\d{2})/g
for (const file of sourceFiles) {
  const text = read(file)
  for (const match of text.matchAll(pricePattern)) {
    if (match[1].replace('.', ',') !== '30,00') {
      failures.push(
        `Onverwachte prijs € ${match[1]} in ${file
          .split(sep)
          .join('/')} (verwacht € 30,00).`
      )
    }
  }
}

const schema = read('src/lib/schema.ts')
if (/aggregateRating|ratingValue|reviewCount/.test(schema)) {
  failures.push(
    'Verwijder verzonnen ratings uit structured data; er zijn nog geen reviews.'
  )
}
if (/numberOfPages|bookFormat/.test(schema)) {
  failures.push(
    'Verwijder onbevestigde boekgegevens (pagina-aantal of uitvoering) uit schema.ts.'
  )
}
if (!schema.includes('PreOrder')) {
  failures.push('De pre-orderstatus ontbreekt in de structured data.')
}

const worksheetRequest = read('src/content/worksheetRequest.ts')
if (!worksheetRequest.includes("VITE_WORKSHEETS_ENABLED === 'true'")) {
  failures.push('De werkbladenroute is niet standaard uitgeschakeld.')
}
const worksheetServer = read('server/worksheet-request.ts')
if (!worksheetServer.includes("WORKSHEETS_ENABLED !== 'true'")) {
  failures.push('De server controleert de werkbladenflag niet.')
}

const news = JSON.parse(read('src/content/news.json'))
if (!Array.isArray(news.items)) {
  failures.push('src/content/news.json mist een items-array.')
}

const envExample = read('.env.example')
const envNames = new Set()
for (const file of sourceFiles) {
  const text = read(file)
  for (const match of text.matchAll(/import\.meta\.env\.(VITE_[A-Z0-9_]+)/g)) {
    envNames.add(match[1])
  }
}
for (const match of read('index.html').matchAll(/VITE_[A-Z0-9_]+/g)) {
  envNames.add(match[0])
}

const serverFiles = exists('server')
  ? readdirSync(join(root, 'server')).filter((file) => file.endsWith('.ts'))
  : []
for (const file of serverFiles) {
  const text = read(join('server', file))
  for (const match of text.matchAll(/process\.env\.([A-Z0-9_]+)/g)) {
    envNames.add(match[1])
  }
}

for (const name of envNames) {
  if (!envExample.includes(name)) {
    warnings.push(`Env-variabele ${name} staat niet in .env.example.`)
  }
}

for (const endpoint of [
  'src/pages/ThankYouPage.tsx',
  'server/checkout.ts',
  'server/order-status.ts',
  'server/mollie-webhook.ts'
]) {
  if (!exists(endpoint)) failures.push(`Verplicht bestand ontbreekt: ${endpoint}`)
}

const scanned = relative(root, join(root, 'src'))
if (failures.length === 0) {
  console.log(
    `Contentcheck ok — ${sourceFiles.length} bestanden in ${scanned} gecontroleerd.`
  )
} else {
  console.error(`Contentcheck mislukt (${failures.length}):`)
  for (const failure of failures) console.error(`  ✗ ${failure}`)
}

for (const warning of warnings) console.warn(`  ! ${warning}`)

process.exit(failures.length > 0 ? 1 : 0)
