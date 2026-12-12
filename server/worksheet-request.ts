import { hasWorksheetSecret, verifyWorksheetToken } from './worksheet-token'

type NetlifyEvent = {
  httpMethod: string
  body: string | null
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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function sendEmail(payload: {
  from: string
  to: string[]
  subject: string
  html: string
  replyTo?: string
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn('RESEND_API_KEY is not configured; skipping worksheet e-mail')
    return false
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: payload.from,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
        ...(payload.replyTo ? { reply_to: payload.replyTo } : {})
      })
    })
    if (!response.ok) {
      console.error('Resend worksheet email failed', response.status)
      return false
    }
    return true
  } catch (error) {
    console.error(
      'Resend worksheet request failed',
      error instanceof Error ? error.message : 'unknown'
    )
    return false
  }
}

export async function handler(event: NetlifyEvent): Promise<NetlifyResult> {
  if (event.httpMethod !== 'POST') {
    return json(405, { message: 'Deze methode wordt niet ondersteund.' })
  }

  if (process.env.WORKSHEETS_ENABLED !== 'true') {
    return json(503, {
      message: 'De werkbladen zijn nog niet beschikbaar gesteld.'
    })
  }

  if (!hasWorksheetSecret()) {
    console.error('WORKSHEET_TOKEN_SECRET is not configured')
    return json(503, {
      message: 'De werkbladen zijn nog niet beschikbaar gesteld.'
    })
  }

  let token = ''
  try {
    const raw = JSON.parse(event.body || '{}') as { token?: unknown }
    token = typeof raw.token === 'string' ? raw.token : ''
  } catch {
    return json(400, { message: 'Ongeldige aanvraag.' })
  }

  const buyer = verifyWorksheetToken(token)
  if (!buyer) {
    return json(400, {
      message:
        'Deze aanvraaglink is niet geldig of is verlopen. Mail info@cirkelvanimpact.nl.'
    })
  }

  const from =
    process.env.CONTACT_FROM_EMAIL ||
    'Cirkel van Impact <website@cirkelvanimpact.nl>'
  const owner =
    process.env.ORDER_NOTIFICATION_EMAIL ||
    process.env.CONTACT_TO_EMAIL ||
    'info@cirkelvanimpact.nl'

  const ownerHtml = `
    <div style="font-family:Inter,Helvetica,Arial,sans-serif;color:#1C2421;line-height:1.6">
      <p style="margin:0 0 16px;font-weight:600">Aanvraag werkbladen</p>
      <p>Een koper heeft via de bevestigingsmail de werkbladen aangevraagd.</p>
      <table style="border-collapse:collapse;font-size:14px">
        <tr><td style="padding:4px 16px 4px 0;color:#66706A">Naam</td><td style="padding:4px 0">${escapeHtml(
          buyer.name || '—'
        )}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#66706A">E-mail</td><td style="padding:4px 0">${escapeHtml(
          buyer.email
        )}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#66706A">Ordernummer</td><td style="padding:4px 0">${escapeHtml(
          buyer.reference
        )}</td></tr>
      </table>
      <p style="margin-top:20px;font-size:13px;color:#66706A">Stuur de werkbladen naar dit e-mailadres volgens de afgesproken voorwaarden.</p>
    </div>
  `

  const customerHtml = `
    <div style="font-family:Inter,Helvetica,Arial,sans-serif;color:#1C2421;line-height:1.65;max-width:560px">
      <p style="font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#C94524;margin:0 0 8px">De Cirkel van Impact</p>
      <h1 style="font-family:Georgia,serif;font-size:26px;margin:0 0 16px">Je aanvraag is ontvangen</h1>
      <p>Hallo ${escapeHtml(buyer.name || 'lezer')},</p>
      <p>Je aanvraag voor de werkbladen bij het boek is ontvangen. We gebruiken de gegevens van je bestelling (${escapeHtml(
        buyer.reference
      )}) en sturen de werkbladen naar dit e-mailadres.</p>
      <p>Vragen? Mail gerust naar <a href="mailto:info@cirkelvanimpact.nl">info@cirkelvanimpact.nl</a>.</p>
      <p style="margin-top:24px">Hartelijke groet,<br />Iepe Soet</p>
    </div>
  `

  const [ownerSent, customerSent] = await Promise.all([
    sendEmail({
      from,
      to: [owner],
      subject: `Werkbladen aangevraagd — ${buyer.reference}`,
      html: ownerHtml
    }),
    sendEmail({
      from,
      to: [buyer.email],
      replyTo: owner,
      subject: 'Je aanvraag voor de werkbladen is ontvangen',
      html: customerHtml
    })
  ])

  if (!ownerSent && !customerSent) {
    return json(502, {
      message:
        'De aanvraag kon niet worden verstuurd. Mail info@cirkelvanimpact.nl.'
    })
  }

  return json(200, { ok: true })
}
