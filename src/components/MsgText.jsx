/**
 * MsgText.jsx
 * Renders Claude's markdown-lite response with bullets, numbered lists, and bold.
 */
export default function MsgText({ text }) {
  const lines = text.split('\n')

  return (
    <div style={{ fontSize: 14, lineHeight: 1.7, color: '#1e293b' }}>
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: 6 }} />

        // Bold parser helper
        const parseBold = (str) =>
          str.split(/\*\*(.+?)\*\*/g).map((part, j) =>
            j % 2 === 1 ? (
              <strong key={j} style={{ fontWeight: 700, color: '#0f172a' }}>
                {part}
              </strong>
            ) : (
              part
            )
          )

        // Heading (# ## ###)
        if (/^#{1,3}\s/.test(line)) {
          return (
            <p
              key={i}
              style={{
                fontWeight: 700,
                color: '#0f172a',
                margin: '10px 0 4px',
                fontFamily: "'Sora', sans-serif",
              }}
            >
              {parseBold(line.replace(/^#+\s/, ''))}
            </p>
          )
        }

        // Numbered list
        if (/^\d+\.\s/.test(line)) {
          const num = line.match(/^\d+/)[0]
          const rest = line.slice(num.length + 2)
          return (
            <div
              key={i}
              style={{ display: 'flex', gap: 8, marginBottom: 5, alignItems: 'flex-start' }}
            >
              <span
                style={{
                  color: '#f97316',
                  fontWeight: 700,
                  flexShrink: 0,
                  minWidth: 18,
                  marginTop: 1,
                }}
              >
                {num}.
              </span>
              <span>{parseBold(rest)}</span>
            </div>
          )
        }

        // Bullet list (•, -, *)
        if (/^[•\-\*]\s/.test(line)) {
          const rest = line.slice(2)
          return (
            <div
              key={i}
              style={{ display: 'flex', gap: 8, marginBottom: 4, alignItems: 'flex-start' }}
            >
              <span
                style={{
                  color: '#fb923c',
                  fontSize: 10,
                  flexShrink: 0,
                  marginTop: 5,
                }}
              >
                ●
              </span>
              <span>{parseBold(rest)}</span>
            </div>
          )
        }

        // Normal paragraph
        return (
          <p key={i} style={{ marginBottom: 4 }}>
            {parseBold(line)}
          </p>
        )
      })}
    </div>
  )
}
