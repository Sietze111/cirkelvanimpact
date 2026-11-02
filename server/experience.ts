type NetlifyEvent = {
  httpMethod: string
  body: string | null
  headers?: Record<string, string | undefined>
}

type NetlifyResult = {
  statusCode: number
  headers: Record<string, string>
  body: string
}

const json = (statusCode: number, data: unknown): NetlifyResult => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  },
  body: JSON.stringify(data)
})

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const attributionLabels: Record<string, string> = {
  anonymous: 'Anoniem',
  named: 'Met naam en rol',
  private: 'Liever niet publiceren'
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function verifyTurnstile(
  token: string,
  remoteIp: string | undefined
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (!token) return false

  const body = new URLSearchParams({ secret, response: token })
  if (remoteIp) body.set('remoteip', remoteIp)

  try {
    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
      }
    )
    if (!response.ok) return false
    const result = (await response.json()) as { success?: boolean }
    return result.success === true
  } catch {
    return false
  }
}

function section(label: string, value: string): string {
  if (!value) return ''
  return `
    <div style="margin-top:18px;padding-top:14px;border-top:1px solid #E6D8C3">
      <p style="margin:0 0 6px;color:#66706A;font-size:13px">${escapeHtml(
        label
      )}</p>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(value)}</p>
    </div>
  `
}

export async function handler(event: NetlifyEvent): Promise<NetlifyResult> {
  if (event.httpMethod !== 'POST') {
    return json(405, { message: 'Deze methode wordt niet ondersteund.' })
  }

  let raw: Record<string, unknown>
  try {
    raw = JSON.parse(event.body || '{}') as Record<string, unknown>
  } catch {
    return json(400, { message: 'Ongeldige aanvraag.' })
  }

  const website = typeof raw.website === 'string' ? raw.website : ''
  if (website.trim().length > 0) {
    return json(200, { ok: true })
  }

  const text = (key: string) =>
    typeof raw[key] === 'string' ? (raw[key] as string).trim() : ''

  const name = text('name')
  const organisation = text('organisation')
  const email = text('email')
  const seen = text('seen')
  const transition = text('transition')
  const changed = text('changed')
  const shortcoming = text('shortcoming')
  const attribution = text('attribution')
  const consent = raw.consent === true
  const startedAt = Number(raw.startedAt)
  const token = typeof raw.turnstileToken === 'string' ? raw.turnstileToken : ''

  if (
    name.length < 2 ||
    name.length > 120 ||
    organisation.length > 200 ||
    !emailPattern.test(email) ||
    email.length > 200 ||
    seen.length < 10 ||
    seen.length > 5000 ||
    transition.length > 2000 ||
    changed.length > 2000 ||
    shortcoming.length > 2000 ||
    !(attribution in attributionLabels) ||
    !consent
  ) {
    return json(422, { message: 'Controleer de ingevulde gegevens.' })
  }

  const age = Date.now() - startedAt
  if (
    !Number.isFinite(startedAt) ||
    age < 1200 ||
    age > 7 * 24 * 60 * 60 * 1000
  ) {
    return json(400, {
      message: 'Het formulier is verlopen. Herlaad de pagina en probeer opnieuw.'
    })
  }

  const remoteIp = event.headers?.['x-nf-client-connection-ip']
  const human = await verifyTurnstile(token, remoteIp)
  if (!human) {
    return json(400, {
      message: 'De beveiligingscontrole is niet gelukt. Probeer het opnieuw.'
    })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL || 'info@cirkelvanimpact.nl'
  const from =
    process.env.CONTACT_FROM_EMAIL ||
    'Cirkel van Impact <website@cirkelvanimpact.nl>'

  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured')
    return json(503, {
      message:
        'Dit formulier is nog niet geconfigureerd. Mail direct naar info@cirkelvanimpact.nl.'
    })
  }

  const html = `
    <div style="font-family:Inter,Helvetica,Arial,sans-serif;color:#1C2421;line-height:1.6">
      <p style="margin:0 0 16px">Nieuwe ervaring via cirkelvanimpact.nl</p>
      <table style="border-collapse:collapse;font-size:14px">
        <tr><td style="padding:4px 16px 4px 0;color:#66706A;vertical-align:top">Naam</td><td style="padding:4px 0">${escapeHtml(
          name
        )}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#66706A;vertical-align:top">E-mail</td><td style="padding:4px 0">${escapeHtml(
          email
        )}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#66706A;vertical-align:top">Organisatie</td><td style="padding:4px 0">${escapeHtml(
          organisation || '—'
        )}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#66706A;vertical-align:top">Gebruik</td><td style="padding:4px 0">${escapeHtml(
          attributionLabels[attribution]
        )}</td></tr>
      </table>
      ${section('Wat is er anders gaan zien?', seen)}
      ${section('Eerste zwakke overgang', transition)}
      ${section('Wat veranderde er werkelijk?', changed)}
      ${section('Waar schoot de Cirkel tekort?', shortcoming)}
    </div>
  `

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Ervaring] ${name}`,
        html
      })
    })

    if (!response.ok) {
      console.error('Resend experience email failed', response.status)
      return json(502, {
        message:
          'Je ervaring kon niet worden verstuurd. Mail direct naar info@cirkelvanimpact.nl.'
      })
    }

    return json(200, { ok: true })
  } catch (error) {
    console.error(
      'Resend experience request failed',
      error instanceof Error ? error.message : 'unknown'
    )
    return json(502, {
      message:
        'Je ervaring kon niet worden verstuurd. Mail direct naar info@cirkelvanimpact.nl.'
    })
  }
}
