import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { TIMELINE_PHASES } from '../data/timelinePhases'
import { TIMELINE_PHASES_HI } from '../data/timelinePhasesHi'
import { useLang } from '../context/LangContext'
import { T } from '../data/translations'

export default function TimelineSection() {
  const { lang } = useLang()
  const t = T[lang].timeline
  const phases = lang === 'hi' ? TIMELINE_PHASES_HI : TIMELINE_PHASES

  const [selectedId, setSelectedId] = useState(1)
  const phase = phases.find((p) => p.id === selectedId)
  const progressPct = Math.round(((selectedId - 1) / (phases.length - 1)) * 100)

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 20px' }}>

      <div style={{ marginBottom: 26 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
          background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 100,
          padding: '4px 12px', fontSize: 11, fontWeight: 700, color: '#b45309', marginBottom: 12 }}>
          📅 {t.badge}
        </div>
        <h1 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 26,
          color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.2 }}>{t.title}</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t.subtitle}</p>
      </div>

      {/* Progress bar */}
      <div style={{ background: 'var(--card-border)', borderRadius: 100, height: 5, marginBottom: 22, overflow: 'hidden' }}>
        <div style={{ height: '100%', background: 'linear-gradient(90deg,#f97316,#f59e0b)',
          borderRadius: 100, width: `${progressPct}%`, transition: 'width .35s ease',
          boxShadow: '0 0 8px #f9731660' }} />
      </div>

      {/* Phase pills */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 16, marginBottom: 22 }}>
        {phases.map((p) => {
          const active = p.id === selectedId
          return (
            <button key={p.id} onClick={() => setSelectedId(p.id)}
              style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: 5, padding: '10px 18px', borderRadius: 18, border: 'none', cursor: 'pointer',
                transition: 'all .2s ease',
                background: active ? 'linear-gradient(135deg,#f97316,#f59e0b)' : '#fff',
                boxShadow: active ? '0 6px 20px #f9731650' : 'var(--shadow-sm)',
                color: active ? '#fff' : 'var(--text-muted)',
                transform: active ? 'translateY(-2px)' : 'none' }}
              onMouseEnter={(e) => { if (!active) { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 6px 16px rgba(0,0,0,.1)' } }}
              onMouseLeave={(e) => { if (!active) { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='var(--shadow-sm)' } }}>
              <span style={{ fontSize: 22 }}>{p.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap',
                fontFamily: "'Sora',sans-serif" }}>{p.phase}</span>
            </button>
          )
        })}
      </div>

      {/* Detail card */}
      {phase && (
        <div key={`${phase.id}-${lang}`} style={{ background: '#fff', borderRadius: 24,
          border: '1px solid var(--card-border)', overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)', animation: 'fadeInUp .28s ease' }}>
          <div style={{ background: 'linear-gradient(135deg,#f97316 0%,#f59e0b 100%)',
            padding: '26px 28px', color: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top:-30, right:-30, width:120, height:120,
              borderRadius:'50%', background:'rgba(255,255,255,.08)', pointerEvents:'none' }} />
            <div style={{ position: 'absolute', bottom:-20, right:60, width:80, height:80,
              borderRadius:'50%', background:'rgba(255,255,255,.06)', pointerEvents:'none' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 16, position: 'relative' }}>
              <span style={{ fontSize: 44 }}>{phase.icon}</span>
              <div>
                <div style={{ fontSize: 10, opacity: 0.75, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>
                  {t.phase} {phase.id} {t.of} {phases.length}
                </div>
                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 24, lineHeight: 1.2 }}>
                  {phase.phase}
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13, opacity: 0.92, lineHeight: lang === 'hi' ? 1.9 : 1.75,
              margin: 0, position: 'relative' }}>{phase.description}</p>
          </div>

          <div style={{ padding: '24px 28px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-faint)',
              textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 16 }}>{t.keyEvents}</div>
            {phase.details.map((detail, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 13, alignItems: 'flex-start' }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#fff7ed,#fef3c7)',
                  border: '2px solid #fed7aa', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%',
                    background: 'linear-gradient(135deg,#f97316,#f59e0b)' }} />
                </div>
                <span style={{ fontSize: 13, color: '#475569',
                  lineHeight: lang === 'hi' ? 1.9 : 1.7 }}>{detail}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '14px 28px', background: 'var(--surface)', borderTop: '1px solid var(--card-border)' }}>
            <button onClick={() => setSelectedId(Math.max(1, selectedId - 1))} disabled={selectedId === 1}
              style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600,
                color: selectedId === 1 ? '#cbd5e1' : 'var(--text-muted)', background: 'none',
                border: 'none', cursor: selectedId === 1 ? 'not-allowed' : 'pointer',
                padding: '6px 10px', borderRadius: 10, transition: 'background .15s' }}
              onMouseEnter={(e) => { if (selectedId !== 1) e.currentTarget.style.background='#fff' }}
              onMouseLeave={(e) => { e.currentTarget.style.background='none' }}>
              <ChevronLeft size={14} /> {t.prev}
            </button>
            <span style={{ fontSize: 11, color: 'var(--text-faint)', fontWeight: 700,
              background: '#fff', padding: '4px 12px', borderRadius: 100,
              border: '1px solid var(--card-border)' }}>
              {selectedId} / {phases.length}
            </span>
            <button onClick={() => setSelectedId(Math.min(phases.length, selectedId + 1))}
              disabled={selectedId === phases.length}
              style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600,
                color: selectedId === phases.length ? '#cbd5e1' : 'var(--text-muted)',
                background: 'none', border: 'none',
                cursor: selectedId === phases.length ? 'not-allowed' : 'pointer',
                padding: '6px 10px', borderRadius: 10, transition: 'background .15s' }}
              onMouseEnter={(e) => { if (selectedId !== phases.length) e.currentTarget.style.background='#fff' }}
              onMouseLeave={(e) => { e.currentTarget.style.background='none' }}>
              {t.next} <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
