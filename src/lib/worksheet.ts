export type WorksheetRequestResult = {
  ok: true
}

export async function requestWorksheets(
  token: string
): Promise<WorksheetRequestResult> {
  const response = await fetch('/api/worksheet-request', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token })
  })

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      message?: string
    } | null
    throw new Error(data?.message || 'De aanvraag is niet gelukt.')
  }

  return { ok: true }
}
