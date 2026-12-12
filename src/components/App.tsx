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
import ReviewsPage from 'pages/ReviewsPage'
import NewsPage from 'pages/NewsPage'
import AboutPage from 'pages/AboutPage'
import ContactPage from 'pages/ContactPage'
import CheckoutPage from 'pages/CheckoutPage'
import ThankYouPage from 'pages/ThankYouPage'
import WorksheetRequestPage from 'pages/WorksheetRequestPage'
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
          <Route path="wat-anderen-zeggen" element={<ReviewsPage />} />
          <Route path="in-het-nieuws" element={<NewsPage />} />
          <Route path="over-iepe" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="bestellen" element={<CheckoutPage />} />
          <Route path="bestellen/bedankt" element={<ThankYouPage />} />
          <Route
            path="werkbladen/aanvragen"
            element={<WorksheetRequestPage />}
          />

          {/* Oude routes blijven werken met een passende bestemming. */}
          <Route
            path="de-aanpak"
            element={<Navigate to="/het-boek#de-cirkel" replace />}
          />
          <Route
            path="de-cirkel"
            element={<Navigate to="/het-boek#de-cirkel" replace />}
          />
          <Route
            path="de-methode"
            element={<Navigate to="/het-boek#de-cirkel" replace />}
          />
          <Route
            path="werkbladen"
            element={<Navigate to="/het-boek" replace />}
          />
          <Route
            path="impactscan"
            element={<Navigate to="/het-boek" replace />}
          />
          <Route
            path="de-impactscan"
            element={<Navigate to="/het-boek" replace />}
          />
          <Route
            path="voor-teams"
            element={
              <Navigate
                to="/contact?subject=Werksessie%20met%20een%20team"
                replace
              />
            }
          />
          <Route
            path="reviews"
            element={<Navigate to="/wat-anderen-zeggen" replace />}
          />
          <Route
            path="ervaringen"
            element={<Navigate to="/wat-anderen-zeggen" replace />}
          />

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
