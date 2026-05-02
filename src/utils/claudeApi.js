/**
 * claudeApi.js
 * Calls the Anthropic Claude API through Vite's dev proxy (/api/claude)
 * so the API key is never exposed in the browser bundle.
 *
 * For production deployment, replace the URL with your own server-side endpoint.
 */

const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY || ''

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

/**
 * @param {Array<{role: string, content: string}>} history
 * @param {'simple'|'detailed'} mode
 * @returns {Promise<string>}
 */
export async function askClaude(history, mode) {
  const url = '/api/claude/v1/messages'

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: getSystemPrompt(mode),
      messages: history.map((m) => ({ role: m.role, content: m.content })),
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message || `HTTP ${response.status}`)
  }

  const data = await response.json()
  return data.content.map((b) => b.text || '').join('\n')
}
