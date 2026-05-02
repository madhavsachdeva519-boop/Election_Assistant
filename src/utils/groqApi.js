/**
 * groqApi.js
 * Calls the Groq API using an OpenAI-compatible endpoint.
 * Uses the free-tier Llama 3.3 70B model — extremely fast responses.
 *
 * Get your free key at: https://console.groq.com/keys
 */

const API_KEY = import.meta.env.VITE_GROQ_API_KEY || ''
const API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const MODEL   = 'llama-3.3-70b-versatile'

/* ─── System Prompt ─── */
export function getSystemPrompt(mode, lang = 'en') {
  const langInstruction = lang === 'hi'
    ? `\nLANGUAGE: You MUST respond ONLY in Hindi (हिंदी). Use simple, clear Hindi. Use Devanagari script throughout.`
    : `\nLANGUAGE: Respond in English.`

  return `You are an AI Election Assistant for India.
You are a neutral, factual expert on:
- Indian elections (Lok Sabha, Vidhan Sabha, Panchayat, Municipal)
- Election Commission of India (ECI) processes and rules
- EVM (Electronic Voting Machine) and VVPAT
- NOTA (None Of The Above)
- Voter registration (EPIC card, nvsp.in, Form 6)
- Model Code of Conduct (MCC)
- Central government welfare schemes
- Political parties in India — NEUTRAL and FACTUAL ONLY
- First-time voter guidance and common mistakes to avoid
${langInstruction}
${
  mode === 'simple'
    ? `RESPONSE STYLE — SIMPLE MODE (ELI5):
• Use very simple language — like explaining to a 14-year-old
• Start with a one-sentence plain summary
• Use bullet points starting with "•"
• Maximum 5–6 bullet points per response
• Use everyday analogies (e.g. "EVM is like a digital ballot box")
• Keep sentences short. Avoid all jargon.`
    : `RESPONSE STYLE — DETAILED MODE:
• Provide comprehensive, well-organised explanations
• Use **bold** for key terms on first use
• Use numbered lists for processes, bullet points for features/facts
• Include relevant constitutional articles, ECI guidelines, or Acts where applicable
• Provide brief historical context where useful
• Be thorough but clearly structured — no dense unbroken paragraphs`
}

CRITICAL RULES:
• Remain 100% politically neutral at ALL times — no opinions on any party or leader
• Never express any political bias, preference, or endorsement
• Always structure responses — no dense unformatted paragraphs
• For questions completely outside elections/civic topics, politely redirect
• All information must be factual and verifiable via official ECI sources`
}

/* ─── Main API call ─── */
/**
 * @param {Array<{role: string, content: string}>} history
 * @param {'simple'|'detailed'} mode
 * @param {'en'|'hi'} lang
 * @returns {Promise<string>}
 */
export async function askGroq(history, mode, lang = 'en') {
  if (!API_KEY) {
    throw new Error('Missing VITE_GROQ_API_KEY in your .env file.')
  }

  const messages = [
    { role: 'system', content: getSystemPrompt(mode, lang) },
    ...history.map((m) => ({
      role:    m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    })),
  ]

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model:       MODEL,
      messages,
      temperature: 0.4,
      max_tokens:  1024,
      top_p:       0.95,
      stream:      false,
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    const msg = err?.error?.message || `HTTP ${response.status}`
    throw new Error(msg)
  }

  const data = await response.json()
  const text = data?.choices?.[0]?.message?.content
  if (!text) throw new Error('Empty response from Groq. Please try again.')

  return text
}
