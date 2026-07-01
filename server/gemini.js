import { GoogleGenAI, Type } from '@google/genai'

// Model chain: try the preferred model first, then fall back to lighter models
// when the preferred one is unavailable or rate-limited (429/503/404).
//   - gemini-2.5-pro  = best quality, but requires BILLING enabled on the key.
//   - gemini-2.5-flash = strong default that works on the free tier.
//   - gemini-2.5-flash-lite = cheaper, with separate quota — a safety net when flash is throttled.
// Set GEMINI_MODEL in .env to change the preferred model (e.g. gemini-2.5-pro once billing is on).
const PREFERRED = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
const MODEL_CHAIN = [...new Set([PREFERRED, 'gemini-2.5-flash', 'gemini-2.5-flash-lite'])]

// Errors worth retrying on the next model in the chain.
function isFallbackWorthy(err) {
  const m = String(err?.message || '')
  return /\b(429|503|404)\b/.test(m) || /quota|exhausted|overloaded|unavailable|not found/i.test(m)
}

let client = null
function getClient() {
  if (client) return client
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set. Copy .env.example to .env and add your key.')
  }
  client = new GoogleGenAI({ apiKey })
  return client
}

// Every character turn returns this shape so the game engine can hook in.
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: 'The in-character spoken dialogue only. No narration, no stage directions.',
    },
    emotion: {
      type: Type.STRING,
      description:
        'One word for the current emotional state: calm, defensive, nervous, fearful, angry, sorrowful, evasive, cryptic, or cornered.',
    },
    stressTell: {
      type: Type.STRING,
      description:
        'A short physical micro-expression observed ONLY when the detective is using Insight, otherwise an empty string. e.g. "Fear spike when the safe is named."',
    },
    revealedClueIds: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        'IDs of clues disclosed in this reply. MUST come from the allowed clue list given in the instructions. Empty array if nothing new was revealed.',
    },
  },
  required: ['reply', 'emotion', 'stressTell', 'revealedClueIds'],
}

/**
 * Relay a single character turn to Gemini and return parsed structured output.
 * @param {object} args
 * @param {string} args.systemPrompt - full persona + ground-truth + rules, built by the frontend engine.
 * @param {{role: 'user'|'model', text: string}[]} args.history - prior turns (detective = user, character = model).
 * @param {string} args.message - the detective's latest message.
 */
export async function chatTurn({ systemPrompt, history = [], message }) {
  const ai = getClient()

  const contents = [
    ...history.map((m) => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: message }] },
  ]

  const config = {
    systemInstruction: systemPrompt,
    responseMimeType: 'application/json',
    responseSchema,
    temperature: 0.9,
    maxOutputTokens: 800,
  }

  // Try each model in the chain until one succeeds.
  let result, lastErr
  for (const model of MODEL_CHAIN) {
    try {
      result = await ai.models.generateContent({ model, contents, config })
      break
    } catch (err) {
      lastErr = err
      if (isFallbackWorthy(err) && model !== MODEL_CHAIN[MODEL_CHAIN.length - 1]) {
        console.warn(`[gemini] ${model} failed (${String(err.message).slice(0, 60)}…) — trying next model`)
        continue
      }
      throw err
    }
  }
  if (!result) throw lastErr

  const raw = result.text
  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch {
    // Fallback: never crash the game if the model returns prose.
    parsed = { reply: raw || '...', emotion: 'cryptic', stressTell: '', revealedClueIds: [] }
  }

  return {
    reply: typeof parsed.reply === 'string' ? parsed.reply : '...',
    emotion: parsed.emotion || 'calm',
    stressTell: parsed.stressTell || '',
    revealedClueIds: Array.isArray(parsed.revealedClueIds) ? parsed.revealedClueIds : [],
  }
}
