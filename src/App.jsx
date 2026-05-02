import { useState, useEffect } from 'react'
import { MessageCircle, Vote, Calendar, User, Building2, Users, Menu, X, Sparkles } from 'lucide-react'

import { LangProvider, useLang } from './context/LangContext'
import { T } from './data/translations'

import ChatSection       from './components/ChatSection'
import VotingSection     from './components/VotingSection'
import TimelineSection   from './components/TimelineSection'
import FirstVoterSection from './components/FirstVoterSection'
import SchemesSection    from './components/SchemesSection'
import PartiesSection    from './components/PartiesSection'

/* ── App shell (needs lang context) ── */
function AppShell() {
  const { lang, toggle } = useLang()
  const t = T[lang]

  const NAV_ITEMS = [
    { id: 'chat',       label: t.nav.chat,       Icon: MessageCircle, badge: null },
    { id: 'voting',     label: t.nav.voting,      Icon: Vote,          badge: null },
    { id: 'timeline',   label: t.nav.timeline,    Icon: Calendar,      badge: null },
    { id: 'firstvoter', label: t.nav.firstvoter,  Icon: User,          badge: lang === 'en' ? 'New' : 'नया' },
    { id: 'schemes',    label: t.nav.schemes,      Icon: Building2,     badge: null },
    { id: 'parties',    label: t.nav.parties,      Icon: Users,         badge: null },
  ]

  const NAV_ACCENT = {
    chat:'#f97316', voting:'#3b82f6', timeline:'#f59e0b',
    firstvoter:'#059669', schemes:'#8b5cf6', parties:'#0284c7',
  }

  const [section, setSection]     = useState('chat')
  const [mode, setMode]           = useState('simple')
  const [sidebarOpen, setSidebar] = useState(true)
  const [isMobile, setMobile]     = useState(false)

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768
      setMobile(mobile)
      setSidebar(!mobile)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const navigate = (id) => { setSection(id); if (isMobile) setSidebar(false) }
  const SIDEBAR_WIDTH = sidebarOpen ? 248 : 66

  /* Hindi font override for body */
  useEffect(() => {
    document.body.style.fontFamily = lang === 'hi'
      ? "'Noto Sans Devanagari', 'Nunito Sans', sans-serif"
      : "'Nunito Sans', sans-serif"
  }, [lang])

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden',
      fontFamily: lang === 'hi' ? "'Noto Sans Devanagari','Nunito Sans',sans-serif" : "'Nunito Sans',sans-serif",
      background:'var(--surface)', transition:'font-family .2s' }}>

      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div onClick={() => setSidebar(false)}
          style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)',
            zIndex:40, backdropFilter:'blur(2px)' }} />
      )}

      {/* ══ SIDEBAR ══ */}
      <aside style={{
        position: isMobile ? 'fixed' : 'relative',
        top:0, left:0, bottom:0, zIndex:50,
        display:'flex', flexDirection:'column',
        width:  isMobile ? (sidebarOpen ? 248 : 0) : SIDEBAR_WIDTH,
        minWidth: isMobile ? (sidebarOpen ? 248 : 0) : SIDEBAR_WIDTH,
        overflow:'hidden',
        background:'linear-gradient(180deg, #0d1b3e 0%, #111827 100%)',
        transition:'width .25s ease, min-width .25s ease',
        flexShrink:0,
        borderRadius: isMobile ? '0 20px 20px 0' : 0,
        boxShadow: isMobile && sidebarOpen ? '4px 0 32px rgba(0,0,0,.4)'
          : sidebarOpen ? '2px 0 16px rgba(0,0,0,.12)' : 'none',
      }}>
        {/* Top glow */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:180,
          background:'radial-gradient(ellipse at 50% -20%, #f9731618 0%, transparent 70%)',
          pointerEvents:'none' }} />

        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:10,
          padding: sidebarOpen ? '20px 16px' : '20px 0',
          justifyContent: sidebarOpen ? 'flex-start' : 'center',
          borderBottom:'1px solid rgba(255,255,255,.07)', flexShrink:0, position:'relative' }}>
          <div style={{ width:40, height:40, borderRadius:14,
            background:'linear-gradient(135deg,#f97316,#f59e0b)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:20, flexShrink:0, boxShadow:'0 4px 16px #f9731660' }}>🗳️</div>
          {sidebarOpen && (
            <div>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:15, color:'#fff', lineHeight:1.1 }}>
                {lang === 'hi' ? 'चुनाव' : 'Election'}
              </div>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:15, color:'#f97316', lineHeight:1.1 }}>
                {lang === 'hi' ? 'सहायक' : 'Assistant'}
              </div>
            </div>
          )}
        </div>

        {/* Section label */}
        {sidebarOpen && (
          <div style={{ padding:'14px 16px 6px', fontSize:9, fontWeight:700,
            color:'rgba(255,255,255,.25)', letterSpacing:1.5, textTransform:'uppercase' }}>
            {t.header.navigation}
          </div>
        )}

        {/* Nav */}
        <nav style={{ flex:1, padding:'6px 8px', overflowY:'auto' }}>
          {NAV_ITEMS.map(({ id, label, Icon, badge }) => {
            const active = section === id
            const accent = NAV_ACCENT[id] || '#f97316'
            return (
              <button key={id} onClick={() => navigate(id)} style={{
                width:'100%', display:'flex', alignItems:'center', gap:12,
                padding: sidebarOpen ? '10px 12px' : '10px 0',
                justifyContent: sidebarOpen ? 'flex-start' : 'center',
                borderRadius:14, border:'none', cursor:'pointer', marginBottom:2,
                transition:'all .2s ease',
                background: active ? `${accent}20` : 'transparent',
                color: active ? accent : 'rgba(255,255,255,.4)',
                boxShadow: active ? `inset 0 0 0 1px ${accent}30` : 'none',
              }}
              onMouseEnter={(e) => { if (!active) { e.currentTarget.style.background='rgba(255,255,255,.06)'; e.currentTarget.style.color='rgba(255,255,255,.75)' } }}
              onMouseLeave={(e) => { if (!active) { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='rgba(255,255,255,.4)' } }}>
                <Icon size={17} style={{ flexShrink:0, color: active ? accent : 'inherit' }} />
                {sidebarOpen && (
                  <>
                    <span style={{ fontSize:13, fontWeight: active ? 700 : 500,
                      flex:1, textAlign:'left', whiteSpace:'nowrap' }}>{label}</span>
                    {badge && (
                      <span style={{ fontSize:9, background:'#22c55e', color:'#fff',
                        padding:'2px 7px', borderRadius:100, fontWeight:700 }}>{badge}</span>
                    )}
                    {active && (
                      <div style={{ width:3, height:18,
                        background:`linear-gradient(180deg,${accent},${accent}88)`,
                        borderRadius:2, flexShrink:0 }} />
                    )}
                  </>
                )}
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        {sidebarOpen && (
          <div style={{ padding:'12px 16px', borderTop:'1px solid rgba(255,255,255,.07)', flexShrink:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:8,
              background:'rgba(249,115,22,.12)', border:'1px solid rgba(249,115,22,.2)',
              borderRadius:10, padding:'7px 10px' }}>
              <Sparkles size={11} color="#f97316" />
              <span style={{ fontSize:10, color:'#fb923c', fontWeight:700 }}>{t.header.poweredBy}</span>
            </div>
            <div style={{ fontSize:9, color:'rgba(255,255,255,.2)', textAlign:'center', lineHeight:1.9 }}>
              {t.header.neutral}<br/>
              <span style={{ color:'rgba(255,255,255,.1)' }}>{t.header.version}</span>
            </div>
          </div>
        )}
      </aside>

      {/* ══ MAIN ══ */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0, overflow:'hidden' }}>

        {/* Header */}
        <header style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 18px',
          background:'#fff', borderBottom:'1px solid var(--card-border)',
          flexShrink:0, zIndex:10, boxShadow:'0 1px 8px rgba(15,23,42,.05)' }}>

          <button onClick={() => setSidebar((o) => !o)}
            style={{ padding:8, borderRadius:10, background:'none', border:'none',
              cursor:'pointer', color:'var(--text-muted)', display:'flex', alignItems:'center',
              transition:'background .15s' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--surface)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}>
            {sidebarOpen && !isMobile ? <X size={18} /> : <Menu size={18} />}
          </button>

          <div style={{ flex:1 }}>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:'var(--text-primary)' }}>
              {NAV_ITEMS.find((n) => n.id === section)?.label}
            </div>
            <div style={{ fontSize:10, color:'var(--text-faint)', marginTop:1 }}>{t.nav.subtitle}</div>
          </div>

          {/* ── Language Toggle ── */}
          <button
            onClick={toggle}
            title={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
            style={{
              padding: '6px 14px', borderRadius:100, border:'1.5px solid var(--card-border)',
              background:'#fff', cursor:'pointer', fontWeight:700,
              fontSize: lang === 'hi' ? 13 : 12,
              color:'var(--text-primary)',
              fontFamily: lang === 'hi'
                ? "'Noto Sans Devanagari','Nunito Sans',sans-serif"
                : "'Nunito Sans',sans-serif",
              transition:'all .2s ease',
              display:'flex', alignItems:'center', gap:6,
              boxShadow:'var(--shadow-sm)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#f97316'
              e.currentTarget.style.color = '#f97316'
              e.currentTarget.style.background = '#fff7ed'
              e.currentTarget.style.transform = 'translateY(-1px)'
              e.currentTarget.style.boxShadow = '0 4px 14px #f9731620'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--card-border)'
              e.currentTarget.style.color = 'var(--text-primary)'
              e.currentTarget.style.background = '#fff'
              e.currentTarget.style.transform = 'none'
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
            }}>
            <span style={{ fontSize:14 }}>{lang === 'en' ? '🇮🇳' : '🇬🇧'}</span>
            {t.header.langToggle}
          </button>

          {/* AI status */}
          <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:11,
            color:'var(--text-faint)', padding:'5px 12px',
            background:'var(--surface)', borderRadius:100, border:'1px solid var(--card-border)' }}>
            <div style={{ width:7, height:7, borderRadius:'50%', background:'#22c55e',
              animation:'pulse 2s infinite', boxShadow:'0 0 6px #22c55e80' }} />
            <span style={{ fontWeight:600 }}>{t.header.aiOnline}</span>
          </div>
        </header>

        {/* Section content */}
        <main style={{ flex:1, overflowY:'auto', display:'flex', flexDirection:'column' }}>
          {section === 'chat'       && <ChatSection mode={mode} setMode={setMode} />}
          {section === 'voting'     && <VotingSection />}
          {section === 'timeline'   && <TimelineSection />}
          {section === 'firstvoter' && <FirstVoterSection />}
          {section === 'schemes'    && <SchemesSection />}
          {section === 'parties'    && <PartiesSection />}
        </main>
      </div>
    </div>
  )
}

/* ── Root: wrap with LangProvider ── */
export default function App() {
  return (
    <LangProvider>
      <AppShell />
    </LangProvider>
  )
}
