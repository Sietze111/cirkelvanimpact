import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { experiences } from 'content/experiences'
import type { Attribution } from 'content/experiences'
import { site } from 'content/site'
import { submitExperience } from 'lib/experience'
import { track } from 'lib/analytics'
import Button from 'components/ui/Button'
import Field, { inputClass } from './Field'
import Turnstile from './Turnstile'

type ExperienceValues = {
  name: string
  organisation: string
  email: string
  seen: string
  transition: string
  changed: string
  shortcoming: string
  attribution: Attribution
  consent: boolean
  website: string
}

type ExperienceErrors = Partial<Record<keyof ExperienceValues, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const emptyValues: ExperienceValues = {
  name: '',
  organisation: '',
  email: '',
  seen: '',
  transition: '',
  changed: '',
  shortcoming: '',
  attribution: 'anonymous',
  consent: false,
  website: ''
}

export default function ExperienceForm() {
  const [values, setValues] = useState<ExperienceValues>(emptyValues)
  const [errors, setErrors] = useState<ExperienceErrors>({})
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')
  const [submitError, setSubmitError] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const startedAt = useRef(Date.now())
  const errorSummaryRef = useRef<HTMLDivElement>(null)
  const focusSummary = useRef(false)

  useEffect(() => {
    if (!focusSummary.current || Object.keys(errors).length === 0) return
    errorSummaryRef.current?.focus()
    focusSummary.current = false
  }, [errors])

  const onTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token)
  }, [])

  const update = <K extends keyof ExperienceValues>(
    key: K,
    value: ExperienceValues[K]
  ) => {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const validate = (): ExperienceErrors => {
    const next: ExperienceErrors = {}
    if (values.website.trim().length > 0) {
      next.website = experiences.validation.website
    }
    if (values.name.trim().length < 2) next.name = experiences.validation.name
    if (!emailPattern.test(values.email.trim())) {
      next.email = experiences.validation.email
    }
    if (values.seen.trim().length < 10) next.seen = experiences.validation.seen
    if (!values.consent) next.consent = experiences.validation.consent
    return next
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validate()
    setErrors(validation)
    if (Object.keys(validation).length > 0) {
      setStatus('idle')
      focusSummary.current = true
      return
    }

    setStatus('sending')
    setSubmitError('')
    try {
      await submitExperience({
        name: values.name.trim(),
        organisation: values.organisation.trim(),
        email: values.email.trim(),
        seen: values.seen.trim(),
        transition: values.transition.trim(),
        changed: values.changed.trim(),
        shortcoming: values.shortcoming.trim(),
        attribution: values.attribution,
        consent: values.consent,
        website: values.website,
        startedAt: startedAt.current,
        turnstileToken
      })
      setStatus('success')
      track('experience_submit', { attribution: values.attribution })
    } catch (error) {
      setStatus('error')
      setSubmitError(
        error instanceof Error ? error.message : experiences.errorBody
      )
    }
  }

  const reset = () => {
    setValues(emptyValues)
    setErrors({})
    setStatus('idle')
    setSubmitError('')
    setTurnstileToken('')
    startedAt.current = Date.now()
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-3xl border border-sage-300 bg-sage-100/60 p-7 sm:p-9"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-white text-sage-600">
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m5 12.5 4 4 10-10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h2 className="mt-5 text-2xl">{experiences.successTitle}</h2>
        <p className="mt-2 max-w-lg text-ink-700">{experiences.successBody}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button to="/de-cirkel" variant="secondary">
            Bekijk de Cirkel
          </Button>
          <Button onClick={reset} variant="ghost">
            {experiences.form.reset}
          </Button>
        </div>
      </div>
    )
  }

  const hasValidationErrors = Object.keys(errors).length > 0

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {hasValidationErrors && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          Controleer de gemarkeerde velden. Je ervaring is nog niet verstuurd.
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <p className="font-semibold">{experiences.errorTitle}</p>
          <p className="mt-1">
            {submitError || experiences.errorBody}{' '}
            <a
              href={`mailto:${site.email}`}
              className="font-medium underline underline-offset-2"
            >
              Mail direct
            </a>
            .
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={experiences.form.name}
          htmlFor="experience-name"
          error={errors.name}
          required
        >
          <input
            id="experience-name"
            name="name"
            type="text"
            autoComplete="name"
            className={inputClass}
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'experience-name-error' : undefined}
            required
          />
        </Field>

        <Field
          label={experiences.form.email}
          htmlFor="experience-email"
          error={errors.email}
          required
        >
          <input
            id="experience-email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? 'experience-email-error' : undefined
            }
            required
          />
        </Field>
      </div>

      <Field
        label={experiences.form.organisation}
        htmlFor="experience-organisation"
        hint={experiences.form.optional}
      >
        <input
          id="experience-organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          className={inputClass}
          value={values.organisation}
          onChange={(event) => update('organisation', event.target.value)}
          aria-describedby="experience-organisation-hint"
        />
      </Field>

      <Field
        label={experiences.form.seen}
        htmlFor="experience-seen"
        error={errors.seen}
        hint={experiences.form.seenHint}
        required
      >
        <textarea
          id="experience-seen"
          name="seen"
          rows={5}
          className={inputClass}
          value={values.seen}
          onChange={(event) => update('seen', event.target.value)}
          aria-invalid={Boolean(errors.seen)}
          aria-describedby={
            errors.seen
              ? 'experience-seen-error experience-seen-hint'
              : 'experience-seen-hint'
          }
          required
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={experiences.form.transition}
          htmlFor="experience-transition"
        >
          <textarea
            id="experience-transition"
            name="transition"
            rows={3}
            className={inputClass}
            value={values.transition}
            onChange={(event) => update('transition', event.target.value)}
          />
        </Field>

        <Field label={experiences.form.changed} htmlFor="experience-changed">
          <textarea
            id="experience-changed"
            name="changed"
            rows={3}
            className={inputClass}
            value={values.changed}
            onChange={(event) => update('changed', event.target.value)}
          />
        </Field>
      </div>

      <Field
        label={experiences.form.shortcoming}
        htmlFor="experience-shortcoming"
      >
        <textarea
          id="experience-shortcoming"
          name="shortcoming"
          rows={3}
          className={inputClass}
          value={values.shortcoming}
          onChange={(event) => update('shortcoming', event.target.value)}
        />
      </Field>

      <fieldset>
        <legend className="text-sm font-medium text-ink-900">
          {experiences.form.attributionLabel}
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {experiences.form.attribution.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink-900/15 bg-white px-4 py-3 text-sm text-ink-700 transition hover:border-coral-300"
            >
              <input
                type="radio"
                name="attribution"
                value={option.value}
                checked={values.attribution === option.value}
                onChange={() => update('attribution', option.value)}
                className="size-4 border-ink-900/30 text-coral-700 focus:ring-coral-700"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <label
          htmlFor="experience-consent"
          className="flex items-start gap-3 text-sm text-ink-700"
        >
          <input
            id="experience-consent"
            name="consent"
            type="checkbox"
            className="mt-1 size-4 rounded border-ink-900/30 text-coral-700 focus:ring-coral-700"
            checked={values.consent}
            onChange={(event) => update('consent', event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-required="true"
            aria-describedby={
              errors.consent ? 'experience-consent-error' : undefined
            }
            required
          />
          <span>
            {experiences.form.consent}
            <span aria-hidden="true" className="ml-1 text-coral-700">
              *
            </span>
          </span>
        </label>
        {errors.consent && (
          <p
            id="experience-consent-error"
            role="alert"
            className="text-sm text-red-700"
          >
            {errors.consent}
          </p>
        )}
        <p className="text-sm leading-relaxed text-ink-500">
          {experiences.form.privacyNote}{' '}
          <Link
            to="/privacy"
            className="font-medium text-coral-700 underline decoration-coral-300 underline-offset-4 hover:decoration-coral-700"
          >
            Lees de privacyverklaring
          </Link>
          .
        </p>
      </div>

      <div
        className="absolute left-[-9999px] top-auto size-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="experience-website">Website</label>
        <input
          id="experience-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update('website', event.target.value)}
        />
      </div>

      <Turnstile onToken={onTurnstileToken} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={status === 'sending'}>
          {status === 'sending'
            ? experiences.form.sending
            : experiences.form.submit}
        </Button>
        <p className="text-sm text-ink-500">{site.responseTime}</p>
      </div>
    </form>
  )
}
