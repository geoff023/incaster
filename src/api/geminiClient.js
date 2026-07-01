// Frontend wrapper over the /api/chat relay (proxied to the Node server on 8787).

export async function sendChat({ systemPrompt, history, message }) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ systemPrompt, history, message }),
  })

  if (!res.ok) {
    let detail = `Request failed (${res.status})`
    try {
      const body = await res.json()
      if (body?.error) detail = body.error
    } catch {
      /* ignore */
    }
    throw new Error(detail)
  }

  return res.json() // { reply, emotion, stressTell, revealedClueIds }
}
