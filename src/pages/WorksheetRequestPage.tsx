import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { worksheetRequest } from 'content/worksheetRequest'
import { seo } from 'content/seo'
import { requestWorksheets } from 'lib/worksheet'
import { track } from 'lib/analytics'
import Seo from 'components/seo/Seo'
import Button from 'components/ui/Button'
import Container from 'components/ui/Container'
import PageHero from 'components/ui/PageHero'
import Section from 'components/ui/Section'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function WorksheetRequestPage() {
  const [params] = useSearchParams()
  const token = params.get('token') || ''
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const onSubmit = async () => {
    if (!token) return
    setStatus('sending')
    setError('')
    try {
      await requestWorksheets(token)
      setStatus('success')
      track('worksheet_request')
    } catch (cause) {
      setStatus('error')
      setError(
        cause instanceof Error ? cause.message : worksheetRequest.errorBody
      )
    }
  }

  const content = (() => {
    if (!worksheetRequest.enabled) {
      return {
        title: worksheetRequest.disabledTitle,
        body: worksheetRequest.disabledBody
      }
    }
    if (!token) {
      return {
        title: worksheetRequest.missingTitle,
        body: worksheetRequest.missingBody
      }
    }
    if (status === 'success') {
      return {
        title: worksheetRequest.successTitle,
        body: worksheetRequest.successBody
      }
    }
    return {
      title: worksheetRequest.title,
      body: worksheetRequest.body
    }
  })()

  return (
    <>
      <Seo {...seo.worksheetRequest} />

      <PageHero
        eyebrow={worksheetRequest.eyebrow}
        title={content.title}
        intro={content.body}
      />

      <Section tone="white" size="sm">
        <Container>
          <div className="mx-auto max-w-2xl rounded-3xl border border-ink-900/10 bg-cream-50 p-7 sm:p-9">
            {worksheetRequest.enabled && token && status === 'idle' && (
              <>
                <p className="text-lg leading-relaxed text-ink-700">
                  {worksheetRequest.intro}
                </p>
                <div className="mt-6">
                  <Button type="button" size="lg" onClick={onSubmit}>
                    {worksheetRequest.button}
                  </Button>
                </div>
              </>
            )}

            {status === 'sending' && (
              <p role="status" className="text-lg text-ink-700">
                {worksheetRequest.sending}
              </p>
            )}

            {status === 'error' && (
              <div role="alert">
                <h2 className="font-display text-2xl text-ink-900">
                  {worksheetRequest.errorTitle}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-ink-600">
                  {error || worksheetRequest.errorBody}
                </p>
                <div className="mt-5">
                  <Button type="button" variant="secondary" onClick={onSubmit}>
                    Probeer opnieuw
                  </Button>
                </div>
              </div>
            )}

            {status === 'success' && (
              <div className="mt-4">
                <Button to="/het-boek" variant="secondary">
                  Bekijk het boek
                </Button>
              </div>
            )}

            {(!worksheetRequest.enabled || !token) && (
              <div className="mt-6">
                <Button to="/contact" variant="secondary">
                  Neem contact op
                </Button>
              </div>
            )}
          </div>
        </Container>
      </Section>
    </>
  )
}
