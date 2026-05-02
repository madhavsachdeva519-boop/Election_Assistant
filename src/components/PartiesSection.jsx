import { useState } from 'react'
import { ChevronDown, Shield } from 'lucide-react'
import { PARTIES } from '../data/parties'
import { useLang } from '../context/LangContext'
import { T } from '../data/translations'

export default function PartiesSection() {
  const { lang } = useLang()
  const t = T[lang].parties

  const [openId, setOpenId] = useState(null)
  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 26 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
          background: '#f8fafc', border: '1px solid var(--card-border)',
          color: 'var(--text-muted)', padding: '4px 12px', borderRadius: 100,
          fontSize: 11, fontWeight: 700, marginBottom: 12 }}>
          <Shield size={11} /> {t.badge}
        </div>
        <h1 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 26,
          color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.2 }}>{t.title}</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: lang === 'hi' ? 1.9 : 1.65, maxWidth: 560 }}>
          {t.subtitle}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {PARTIES.map((party) => {
          const isOpen = openId === party.id
          return (
            <div key={party.id} onClick={() => toggle(party.id)}
              style={{ background: '#fff', border: `1.5px solid ${isOpen ? party.color : 'var(--card-border)'}`,
                borderRadius: 22, cursor: 'pointer', overflow: 'hidden',
                boxShadow: isOpen ? `0 8px 32px ${party.color}28` : 'var(--shadow-sm)',
                transition: 'all .22s ease' }}
              onMouseEnter={(e) => { if (!isOpen) { e.currentTarget.style.borderColor=party.color+'44'; e.currentTarget.style.boxShadow=`0 4px 16px ${party.color}14` } }}
              onMouseLeave={(e) => { if (!isOpen) { e.currentTarget.style.borderColor='var(--card-border)'; e.currentTarget.style.boxShadow='var(--shadow-sm)' } }}>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px' }}>
                <div style={{ width: 54, height: 54, borderRadius: 18,
                  background: `linear-gradient(135deg, ${party.color}, ${party.color}cc)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontFamily: "'Sora',sans-serif", fontWeight: 800,
                  fontSize: 11, flexShrink: 0, textAlign: 'center', lineHeight: 1.2, padding: '0 4px',
                  boxShadow: isOpen ? `0 4px 14px ${party.color}50` : 'none', transition: 'box-shadow .2s' }}>
                  {party.abbr}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 14,
                    color: 'var(--text-primary)', marginBottom: 3 }}>{party.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', marginBottom: 6 }}>{party.ideology}</div>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)', display:'flex', alignItems:'center', gap:4 }}>
                      🏛️ {party.alliance}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: party.color,
                      background: party.bg, padding: '1px 8px', borderRadius: 100 }}>
                      📊 {party.seats}
                    </span>
                  </div>
                </div>
                <ChevronDown size={16} style={{ color: isOpen ? party.color : '#cbd5e1',
                  transition: 'transform .22s', transform: isOpen ? 'rotate(180deg)' : 'none', flexShrink: 0 }} />
              </div>

              {isOpen && (
                <div style={{ borderTop: `1px solid ${party.color}18`, padding: '18px 18px 16px',
                  background: party.bg, animation: 'fadeInUp .22s ease' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
                    {[{ label: t.foundedLbl, value: party.founded }, { label: t.symbolLbl, value: party.symbol }].map((item) => (
                      <div key={item.label} style={{ background: 'rgba(255,255,255,.8)',
                        borderRadius: 14, padding: '10px 14px', border: `1px solid ${party.color}15` }}>
                        <div style={{ fontSize: 9, color: 'var(--text-faint)', fontWeight: 700,
                          textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{item.label}</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{item.value}</div>
                      </div>
                    ))}
                    <div style={{ background: 'rgba(255,255,255,.8)', borderRadius: 14,
                      padding: '10px 14px', gridColumn: '1 / -1', border: `1px solid ${party.color}15` }}>
                      <div style={{ fontSize: 9, color: 'var(--text-faint)', fontWeight: 700,
                        textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{t.leaderLbl}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{party.leader}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-faint)',
                    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>{t.policyLbl}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                    {party.policies.map((policy, i) => (
                      <span key={i} style={{ fontSize: 11, padding: '5px 13px', borderRadius: 100,
                        fontWeight: 600, background: 'rgba(255,255,255,.85)',
                        color: party.color, border: `1px solid ${party.color}28` }}>{policy}</span>
                    ))}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', fontStyle: 'italic',
                    marginTop: 14, paddingTop: 12, borderTop: `1px solid ${party.color}18`,
                    lineHeight: lang === 'hi' ? 1.9 : 1.65 }}>{t.policyNote}</div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div style={{ marginTop: 20, padding: '16px 20px',
        background: '#f8fafc', border: '1px solid var(--card-border)',
        borderRadius: 18, fontSize: 12, color: 'var(--text-muted)',
        lineHeight: lang === 'hi' ? 1.9 : 1.7 }}>{t.disclaimer}</div>
    </div>
  )
}
