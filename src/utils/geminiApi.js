/**
 * geminiApi.js
 * Calls the Google Gemini API directly from the browser using VITE_GEMINI_API_KEY.
 * Free-tier friendly — no proxy needed.
 *
 * Get your free key at: https://aistudio.google.com/app/apikey
 */

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''
const MODEL   = 'gemini-2.0-flash'
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`

/* ─── System Prompt ─── */
export function getSystemPrompt(mode) {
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

${
  mode === 'simple'
    ? `RESPONSE STYLE — SIMPLE MODE (ELI5):
• Use very simple, plain English — like explaining to a 14-year-old
• Start with a one-sentence plain-English summary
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

/* ─── History converter ─── */
// ChatSection stores { role: 'user'|'assistant', content: string }
// Gemini expects { role: 'user'|'model', parts: [{ text }] }
function toGeminiContents(history, systemPrompt) {
  const contents = []

  // Inject system prompt as first user turn (Gemini flash supports system_instruction too,
  // but this pattern works universally on all free-tier models)
  contents.push({
    role: 'user',
    parts: [{ text: `[SYSTEM]\n${systemPrompt}\n[/SYSTEM]\n\nUnderstood. I am ready to assist as the AI Election Assistant.` }],
  })
  contents.push({
    role: 'model',
    parts: [{ text: 'Understood. I am ready to assist as your neutral AI Election Assistant for India.' }],
  })

  for (const msg of history) {
    contents.push({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    })
  }

  return contents
}

/* ─── Main API call ─── */
/**
 * @param {Array<{role: string, content: string}>} history  – full chat history incl. latest user msg
 * @param {'simple'|'detailed'} mode
 * @returns {Promise<string>}
 */
export async function askGemini(history, mode) {
  if (!API_KEY) {
    throw new Error('Missing VITE_GEMINI_API_KEY in your .env file.')
  }

  const systemPrompt = getSystemPrompt(mode)
  const contents     = toGeminiContents(history, systemPrompt)

  const response = await fetch(`${API_URL}?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      generationConfig: {
        temperature:     0.4,
        topK:            40,
        topP:            0.95,
        maxOutputTokens: 1024,
      },
      safetySettings: [
        { category: 'HARM_CATEGORY_HARASSMENT',        threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_HATE_SPEECH',       threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      ],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    const msg = err?.error?.message || `HTTP ${response.status}`
    throw new Error(msg)
  }

  const data = await response.json()

  // Extract text from candidates
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('\n')
  if (!text) throw new Error('Empty response from Gemini. Please try again.')

  return text
}
