import type { Attribution } from 'content/experiences'

export type ExperiencePayload = {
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
  startedAt: number
  turnstileToken: string
}

export type ExperienceResult = {
  ok: true
  demo?: boolean
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function submitExperience(
  payload: ExperiencePayload
): Promise<ExperienceResult> {
  const useReal = import.meta.env.VITE_USE_REAL_CONTACT === 'true'
  if (import.meta.env.DEV && !useReal) {
    await wait(700)
    return { ok: true, demo: true }
  }

  const response = await fetch('/api/experience', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    if (response.status === 404 || response.status === 405) {
      throw new Error('Dit formulier is op deze omgeving niet beschikbaar.')
    }
    const data = (await response.json().catch(() => null)) as {
      message?: string
    } | null
    throw new Error(data?.message || 'Het versturen is niet gelukt.')
  }

  return { ok: true }
}
