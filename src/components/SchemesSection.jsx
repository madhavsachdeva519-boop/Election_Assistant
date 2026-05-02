import { useState } from 'react'
import { ChevronDown, ExternalLink, Info } from 'lucide-react'
import { SCHEMES } from '../data/schemes'
import { SCHEMES_HI } from '../data/schemesHi'
import { useLang } from '../context/LangContext'
import { T } from '../data/translations'

export default function SchemesSection() {
  const { lang } = useLang()
  const t = T[lang].schemes
  const schemes = lang === 'hi' ? SCHEMES_HI : SCHEMES

  const [openId, setOpenId] = useState(null)
  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
          background: '#faf5ff', border: '1px solid #e9d5ff',
          color: '#7c3aed', padding: '4px 12px', borderRadius: 100,
          fontSize: 11, fontWeight: 700, marginBottom: 12 }}>{t.badge}</div>
        <h1 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 26,
          color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.2 }}>{t.title}</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: lang === 'hi' ? 1.9 : 1.65 }}>{t.subtitle}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 12 }}>
        {schemes.map((scheme) => {
          const isOpen = openId === scheme.id
          return (
            <div key={scheme.id} onClick={() => toggle(scheme.id)}
              style={{ background: '#fff', border: `1.5px solid ${isOpen ? scheme.catColor : 'var(--card-border)'}`,
                borderRadius: 22, cursor: 'pointer', overflow: 'hidden',
                boxShadow: isOpen ? `0 8px 28px ${scheme.catColor}22` : 'var(--shadow-sm)',
                transition: 'all .22s ease' }}
              onMouseEnter={(e) => { if (!isOpen) { e.currentTarget.style.borderColor=scheme.catColor+'44'; e.currentTarget.style.boxShadow=`0 4px 16px ${scheme.catColor}15`; e.currentTarget.style.transform='translateY(-2px)' } }}
              onMouseLeave={(e) => { if (!isOpen) { e.currentTarget.style.borderColor='var(--card-border)'; e.currentTarget.style.boxShadow='var(--shadow-sm)'; e.currentTarget.style.transform='none' } }}>

              <div style={{ padding: '18px 18px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 13, marginBottom: 10 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 16, flexShrink: 0,
                    background: scheme.catBg, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 28, border: `1px solid ${scheme.catColor}20`,
                    boxShadow: isOpen ? `0 4px 12px ${scheme.catColor}25` : 'none', transition: 'box-shadow .2s' }}>
                    {scheme.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: scheme.catColor,
                      background: scheme.catBg, padding: '2px 9px', borderRadius: 100,
                      display: 'inline-block', marginBottom: 5, border: `1px solid ${scheme.catColor}20` }}>
                      {scheme.category}
                    </div>
                    <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 13,
                      color: 'var(--text-primary)', lineHeight: 1.35, marginBottom: 3 }}>{scheme.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>
                      {t.since} {scheme.launched} · {scheme.ministry}
                    </div>
                  </div>
                  <ChevronDown size={15} style={{ color: isOpen ? scheme.catColor : '#cbd5e1',
                    transition: 'transform .22s', transform: isOpen ? 'rotate(180deg)' : 'none',
                    flexShrink: 0, marginTop: 2 }} />
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-muted)',
                  lineHeight: lang === 'hi' ? 1.9 : 1.7, margin: 0 }}>{scheme.description}</p>
              </div>

              {isOpen && (
                <div style={{ background: scheme.catBg, borderTop: `1px solid ${scheme.catColor}20`,
                  padding: '16px 18px', animation: 'fadeInUp .22s ease' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: scheme.catColor,
                    textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 6 }}>{t.eligLabel}</div>
                  <p style={{ fontSize: 12, color: '#374151', marginBottom: 14,
                    lineHeight: lang === 'hi' ? 1.9 : 1.7,
                    background: 'rgba(255,255,255,.7)', borderRadius: 10, padding: '8px 12px',
                    border: `1px solid ${scheme.catColor}15` }}>{scheme.eligibility}</p>
                  <div style={{ fontSize: 10, fontWeight: 700, color: scheme.catColor,
                    textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 10 }}>{t.benefLabel}</div>
                  {scheme.benefits.map((benefit, i) => (
                    <div key={i} style={{ display: 'flex', gap: 9, marginBottom: 7, alignItems: 'flex-start' }}>
                      <span style={{ color: '#22c55e', flexShrink: 0, marginTop: 1,
                        background: '#f0fdf4', borderRadius: '50%', width: 18, height: 18,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 10, fontWeight: 800 }}>✓</span>
                      <span style={{ fontSize: 12, color: '#374151',
                        lineHeight: lang === 'hi' ? 1.9 : 1.6 }}>{benefit}</span>
                    </div>
                  ))}
                  <a href={`https://${scheme.website}`} target="_blank" rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5,
                      marginTop: 14, fontSize: 11, fontWeight: 700, color: scheme.catColor,
                      textDecoration: 'none', background: 'rgba(255,255,255,.8)',
                      padding: '6px 12px', borderRadius: 100,
                      border: `1px solid ${scheme.catColor}25`, transition: 'all .15s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background='#fff' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background='rgba(255,255,255,.8)' }}>
                    <ExternalLink size={11} /> {scheme.website}
                  </a>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div style={{ marginTop: 20, padding: '14px 18px',
        background: '#f8fafc', borderRadius: 14, border: '1px solid var(--card-border)',
        fontSize: 12, color: 'var(--text-muted)', lineHeight: lang === 'hi' ? 1.9 : 1.65,
        display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <Info size={14} style={{ flexShrink: 0, marginTop: 1, color: '#94a3b8' }} />
        {t.disclaimer}
      </div>
    </div>
  )
}
