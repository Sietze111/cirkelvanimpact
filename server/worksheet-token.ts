import { createHmac, timingSafeEqual } from 'node:crypto'

export type WorksheetTokenPayload = {
  email: string
  name: string
  reference: string
  exp: number
}

/**
 * The token is a signed, self-contained record of the buyer. It lets the
 * worksheet request reuse the order data without storing it again. The secret
 * must be configured before the route is enabled.
 */
function secret(): string {
  return (
    process.env.WORKSHEET_TOKEN_SECRET ||
    process.env.MOLLIE_API_KEY ||
    ''
  )
}

export function hasWorksheetSecret(): boolean {
  return secret().length > 0
}

function base64url(value: Buffer | string): string {
  return Buffer.from(value)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

function sign(payload: string): string {
  return base64url(createHmac('sha256', secret()).update(payload).digest())
}

export function signWorksheetToken(
  data: Omit<WorksheetTokenPayload, 'exp'>,
  ttlDays = 180
): string {
  const payload: WorksheetTokenPayload = {
    ...data,
    exp: Date.now() + ttlDays * 24 * 60 * 60 * 1000
  }
  const encoded = base64url(JSON.stringify(payload))
  return `${encoded}.${sign(encoded)}`
}

export function verifyWorksheetToken(
  token: string
): WorksheetTokenPayload | null {
  const [encoded, signature] = token.split('.')
  if (!encoded || !signature) return null

  const expected = sign(encoded)
  const given = Buffer.from(signature)
  const wanted = Buffer.from(expected)
  if (given.length !== wanted.length) return null
  if (!timingSafeEqual(given, wanted)) return null

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as WorksheetTokenPayload
    if (
      typeof payload.email !== 'string' ||
      typeof payload.reference !== 'string' ||
      typeof payload.exp !== 'number' ||
      payload.exp < Date.now()
    ) {
      return null
    }
    return payload
  } catch {
    return null
  }
}
