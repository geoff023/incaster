import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { chatTurn } from './gemini.js'

const app = express()
const PORT = process.env.PORT || 8787

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, hasKey: Boolean(process.env.GEMINI_API_KEY) })
})

// The only real endpoint: relay one character turn to Gemini.
app.post('/api/chat', async (req, res) => {
  const { systemPrompt, history, message } = req.body || {}
  if (!systemPrompt || typeof message !== 'string') {
    return res.status(400).json({ error: 'systemPrompt and message are required.' })
  }
  try {
    const turn = await chatTurn({ systemPrompt, history, message })
    res.json(turn)
  } catch (err) {
    console.error('[chat] error:', err.message)
    res.status(500).json({ error: friendlyError(err.message) })
  }
})

// Gemini SDK errors arrive as a stringified JSON blob; pull out something human.
function friendlyError(raw) {
  if (!raw) return 'Gemini request failed.'
  try {
    const obj = JSON.parse(raw)
    const e = obj.error || obj
    if (e.code === 429) return 'Gemini rate limit / quota reached. Check your key\'s billing, or wait a minute and retry.'
    if (e.code === 404) return `Model not available: ${e.message}`
    if (e.code === 503) return 'Gemini is busy right now — try again in a moment.'
    if (e.message) return e.message
  } catch {
    /* not JSON — fall through */
  }
  return raw
}

app.listen(PORT, () => {
  const hasKey = Boolean(process.env.GEMINI_API_KEY)
  console.log(`\n  Incaster relay listening on http://localhost:${PORT}`)
  if (!hasKey) {
    console.log('  ⚠  GEMINI_API_KEY is not set — copy .env.example to .env and add your key.\n')
  } else {
    console.log('  ✓  Gemini key loaded.\n')
  }
})
