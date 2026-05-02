import { useState } from 'react'
import { ChevronDown, CheckCircle2 } from 'lucide-react'
import { VOTING_STEPS } from '../data/votingSteps'
import { VOTING_STEPS_HI } from '../data/votingStepsHi'
import { useLang } from '../context/LangContext'
import { T } from '../data/translations'

export default function VotingSection() {
  const { lang } = useLang()
  const t = T[lang].voting
  const steps = lang === 'hi' ? VOTING_STEPS_HI : VOTING_STEPS

  const [openId, setOpenId] = useState(null)
  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '32px 20px' }}>

      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
          background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 100,
          padding: '4px 12px', fontSize: 11, fontWeight: 700, color: '#c2410c', marginBottom: 12 }}>
          <CheckCircle2 size={11} /> {t.badge}
        </div>
        <h1 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 26,
          color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.2 }}>
          {t.title}
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}>{t.subtitle}</p>
      </div>

      {steps.map((step) => {
        const isOpen = openId === step.id
        return (
          <div key={step.id} onClick={() => toggle(step.id)}
            style={{ background: '#fff', border: `1.5px solid ${isOpen ? step.color : 'var(--card-border)'}`,
              borderRadius: 20, marginBottom: 10, cursor: 'pointer', overflow: 'hidden',
              boxShadow: isOpen ? `0 8px 28px ${step.color}22` : 'var(--shadow-sm)',
              transition: 'all .22s ease' }}
            onMouseEnter={(e) => { if (!isOpen) { e.currentTarget.style.borderColor = step.color + '55'; e.currentTarget.style.boxShadow = `0 4px 16px ${step.color}15` } }}
            onMouseLeave={(e) => { if (!isOpen) { e.currentTarget.style.borderColor = 'var(--card-border)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' } }}>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 18px' }}>
              <div style={{ width: 50, height: 50, borderRadius: 17, background: step.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, flexShrink: 0,
                boxShadow: isOpen ? `0 4px 14px ${step.color}30` : 'none', transition: 'box-shadow .2s' }}>
                {step.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: step.color,
                  background: step.bg, padding: '2px 10px', borderRadius: 100,
                  display: 'inline-block', marginBottom: 4 }}>
                  {lang === 'hi' ? `चरण ${step.id}` : `STEP ${step.id}`}
                </span>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.3 }}>{step.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{step.subtitle}</div>
              </div>
              <ChevronDown size={16} style={{ color: isOpen ? step.color : '#cbd5e1',
                transition: 'transform .22s', transform: isOpen ? 'rotate(180deg)' : 'none', flexShrink: 0 }} />
            </div>

            {isOpen && (
              <div style={{ padding: '0 18px 18px', borderTop: `1px solid ${step.color}22`,
                animation: 'fadeInUp .22s ease' }}>
                <p style={{ fontSize: 13, color: '#475569', lineHeight: lang === 'hi' ? 1.9 : 1.8,
                  marginTop: 14, marginBottom: 14 }}>{step.description}</p>
                <div style={{ background: step.bg, borderRadius: 14, padding: '12px 16px',
                  display: 'flex', alignItems: 'flex-start', gap: 10, border: `1px solid ${step.color}22` }}>
                  <span style={{ fontSize: 18, flexShrink: 0 }}>💡</span>
                  <span style={{ fontSize: 12, color: step.color, fontWeight: 600,
                    lineHeight: lang === 'hi' ? 1.9 : 1.6 }}>{step.tip}</span>
                </div>
              </div>
            )}
          </div>
        )
      })}

      <div style={{ background: 'linear-gradient(135deg,#fff7ed,#fef3c7)',
        border: '1px solid #fed7aa', borderRadius: 20, padding: '20px 22px', marginTop: 12 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: '#c2410c', marginBottom: 8 }}>{t.resources}</div>
        <div style={{ fontSize: 12, color: '#475569', lineHeight: 2.2, display: 'flex', flexWrap: 'wrap', gap: '4px 14px' }}>
          <a href="https://voters.eci.gov.in" target="_blank" rel="noreferrer"
            style={{ color: '#7c3aed', fontWeight: 700, textDecoration: 'none' }}>voters.eci.gov.in</a>
          <a href="https://nvsp.in" target="_blank" rel="noreferrer"
            style={{ color: '#7c3aed', fontWeight: 700, textDecoration: 'none' }}>nvsp.in</a>
          <span>{lang === 'hi' ? 'वोटर हेल्पलाइन:' : 'Voter Helpline:'} <strong>1950</strong></span>
        </div>
      </div>
    </div>
  )
}
