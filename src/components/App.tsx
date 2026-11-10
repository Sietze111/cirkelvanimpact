import { Navigate, Route, Routes } from 'react-router-dom'
import { seo } from 'content/seo'
import { cookies } from 'content/legal/cookies'
import { delivery } from 'content/legal/delivery'
import { privacy } from 'content/legal/privacy'
import { terms } from 'content/legal/terms'
import { organizationSchema, websiteSchema } from 'lib/schema'
import JsonLd from 'components/seo/JsonLd'
import Layout from 'components/layout/Layout'
import Home from 'pages/Home'
import BookPage from 'pages/BookPage'
import ApproachPage from 'pages/ApproachPage'
import ExperiencesPage from 'pages/ExperiencesPage'
import AboutPage from 'pages/AboutPage'
import ContactPage from 'pages/ContactPage'
import CheckoutPage from 'pages/CheckoutPage'
import ThankYouPage from 'pages/ThankYouPage'
import LegalPage from 'pages/LegalPage'
import NotFoundPage from 'pages/NotFoundPage'

export default function App() {
  return (
    <>
      <JsonLd data={[organizationSchema, websiteSchema]} />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="het-boek" element={<BookPage />} />
          <Route path="de-aanpak" element={<ApproachPage />} />
          <Route
            path="de-cirkel"
            element={<Navigate to="/de-aanpak" replace />}
          />
          <Route
            path="de-methode"
            element={<Navigate to="/de-aanpak" replace />}
          />
          <Route
            path="werkbladen"
            element={<Navigate to="/de-aanpak#werkbladen" replace />}
          />
          <Route
            path="voor-teams"
            element={<Navigate to="/de-aanpak#met-een-team" replace />}
          />
          <Route
            path="reviews"
            element={<Navigate to="/het-boek#reacties" replace />}
          />
          <Route path="ervaringen" element={<ExperiencesPage />} />
          <Route path="over-iepe" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="bestellen" element={<CheckoutPage />} />
          <Route path="bestellen/bedankt" element={<ThankYouPage />} />
          <Route
            path="privacy"
            element={<LegalPage content={privacy} meta={seo.privacy} />}
          />
          <Route
            path="voorwaarden"
            element={<LegalPage content={terms} meta={seo.terms} />}
          />
          <Route
            path="levering-en-retour"
            element={<LegalPage content={delivery} meta={seo.delivery} />}
          />
          <Route
            path="cookies"
            element={<LegalPage content={cookies} meta={seo.cookies} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
