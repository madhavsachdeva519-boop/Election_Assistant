import { useState, useEffect, useRef, useCallback } from 'react'
import { Send, Mic, MicOff, RefreshCw, Sparkles, Zap, BookOpen } from 'lucide-react'
import MsgText from './MsgText'
import { askGroq } from '../utils/groqApi'
import { QUICK_QUESTIONS } from '../data/quickQuestions'
import { QUICK_QUESTIONS_HI } from '../data/quickQuestionsHi'
import { useLang } from '../context/LangContext'
import { T } from '../data/translations'

const STORAGE_KEY = 'eia_chat_history_v4'

export default function ChatSection({ mode, setMode }) {
  const { lang } = useLang()
  const t = T[lang].chat

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })
  const [input, setInput]         = useState('')
  const [loading, setLoading]     = useState(false)
  const [listening, setListening] = useState(false)
  const [error, setError]         = useState(null)
  const bottomRef      = useRef(null)
  const textareaRef    = useRef(null)
  const recognitionRef = useRef(null)

  const QQ = lang === 'hi' ? QUICK_QUESTIONS_HI : QUICK_QUESTIONS

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, loading])
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-60))) } catch {}
  }, [messages])

  const autoResize = (el) => { el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 120) + 'px' }

  const sendMessage = useCallback(async (overrideText) => {
    const text = (overrideText ?? input).trim()
    if (!text || loading) return
    setInput('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
    setError(null)
    const userMsg = { role: 'user', content: text, id: Date.now() }
    const updatedHistory = [...messages, userMsg]
    setMessages(updatedHistory)
    setLoading(true)
    try {
      const reply = await askGroq(updatedHistory, mode, lang)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply, id: Date.now() + 1 }])
    } catch (err) {
      setError(err.message || 'Connection failed')
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: t.errHint,
        id: Date.now() + 1,
      }])
    } finally { setLoading(false) }
  }, [input, messages, mode, loading, lang, t])

  const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }

  const startVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { alert('Voice input requires Chrome or Edge.'); return }
    if (listening) { recognitionRef.current?.stop(); setListening(false); return }
    const rec = new SR()
    rec.lang = lang === 'hi' ? 'hi-IN' : 'en-IN'
    rec.interimResults = false; rec.maxAlternatives = 1
    rec.onresult = (e) => { setInput(e.results[0][0].transcript); setListening(false) }
    rec.onerror = () => setListening(false)
    rec.onend   = () => setListening(false)
    recognitionRef.current = rec; rec.start(); setListening(true)
  }

  const clearHistory = () => {
    const confirmMsg = lang === 'hi' ? 'सभी चैट इतिहास साफ़ करें?' : 'Clear all chat history?'
    if (window.confirm(confirmMsg)) { setMessages([]); localStorage.removeItem(STORAGE_KEY) }
  }

  const hasMsgs = messages.length > 0
  const canSend = !!input.trim() && !loading

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--surface)' }}>

      {/* Header */}
      <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--card-border)', background:'#fff',
        display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0, gap:12,
        flexWrap:'wrap', boxShadow:'0 1px 6px rgba(15,23,42,.05)' }}>
        <div>
          <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:15, color:'var(--text-primary)',
            display:'flex', alignItems:'center', gap:7 }}>
            <span>🗳️</span> {t.title}
          </div>
          <div style={{ fontSize:11, color:'var(--text-faint)', marginTop:2, display:'flex', alignItems:'center', gap:5 }}>
            <Sparkles size={10} color="#f97316" /> {t.subtitle}
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          {/* Mode toggle */}
          <div style={{ display:'flex', background:'var(--surface)', borderRadius:100, padding:3,
            border:'1px solid var(--card-border)', gap:2 }}>
            {[{ id:'simple', label: T[lang].chat.simple, Icon:Zap }, { id:'detailed', label: T[lang].chat.detailed, Icon:BookOpen }].map(({ id, label, Icon }) => (
              <button key={id} onClick={() => setMode(id)} style={{
                padding:'5px 13px', borderRadius:100, fontSize:11, fontWeight:700, border:'none',
                cursor:'pointer', display:'flex', alignItems:'center', gap:5, transition:'all .2s ease',
                background: mode===id ? (id==='simple' ? 'linear-gradient(135deg,#f97316,#f59e0b)' : 'linear-gradient(135deg,#6366f1,#8b5cf6)') : 'transparent',
                color: mode===id ? '#fff' : 'var(--text-faint)',
                boxShadow: mode===id ? '0 2px 8px rgba(0,0,0,.12)' : 'none',
              }}>
                <Icon size={10} /> {label}
              </button>
            ))}
          </div>
          {hasMsgs && (
            <button onClick={clearHistory} title={t.clearTitle}
              style={{ padding:7, borderRadius:10, background:'none', border:'1px solid var(--card-border)',
                color:'var(--text-faint)', cursor:'pointer', display:'flex', alignItems:'center', transition:'all .15s' }}
              onMouseEnter={(e)=>{ e.currentTarget.style.borderColor='#fca5a5'; e.currentTarget.style.color='#ef4444' }}
              onMouseLeave={(e)=>{ e.currentTarget.style.borderColor='var(--card-border)'; e.currentTarget.style.color='var(--text-faint)' }}>
              <RefreshCw size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div style={{ background:'#fff1f2', borderBottom:'1px solid #fecdd3', padding:'9px 20px',
          fontSize:12, color:'#be123c', flexShrink:0, display:'flex', alignItems:'center', gap:8 }}>
          ⚠️ {error} — Check <code style={{ background:'#ffe4e6', padding:'1px 5px', borderRadius:4 }}>{t.errorKey}</code> in <code style={{ background:'#ffe4e6', padding:'1px 5px', borderRadius:4 }}>{t.errorEnv}</code>
        </div>
      )}

      {/* Messages */}
      <div style={{ flex:1, overflowY:'auto', padding:'20px 20px 8px' }}>
        {!hasMsgs ? (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
            minHeight:'60vh', textAlign:'center', animation:'fadeInUp .5s ease' }}>
            <div style={{ width:76, height:76, borderRadius:26, background:'linear-gradient(135deg,#f97316,#f59e0b)',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:34,
              marginBottom:20, boxShadow:'0 12px 36px #f9731650' }}>🗳️</div>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:24,
              color:'var(--text-primary)', marginBottom:8 }}>{t.welcomeTitle}</div>
            <div style={{ fontSize:14, color:'var(--text-muted)', maxWidth:400,
              lineHeight:1.85, marginBottom:36 }}>{t.welcomeSub}</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',
              gap:9, width:'100%', maxWidth:540 }}>
              {QQ.map((q, i) => (
                <button key={i} onClick={() => sendMessage(q)}
                  style={{ textAlign:'left', padding:'12px 16px', background:'#fff',
                    border:'1px solid var(--card-border)', borderRadius:16, fontSize:12,
                    color:'var(--text-muted)', cursor:'pointer', lineHeight:1.6,
                    transition:'all .2s ease', boxShadow:'var(--shadow-sm)' }}
                  onMouseEnter={(e)=>{ e.currentTarget.style.borderColor='#fdba74'; e.currentTarget.style.background='#fff7ed';
                    e.currentTarget.style.color='#c2410c'; e.currentTarget.style.transform='translateY(-2px)';
                    e.currentTarget.style.boxShadow='0 6px 20px #f9731622' }}
                  onMouseLeave={(e)=>{ e.currentTarget.style.borderColor='var(--card-border)'; e.currentTarget.style.background='#fff';
                    e.currentTarget.style.color='var(--text-muted)'; e.currentTarget.style.transform='translateY(0)';
                    e.currentTarget.style.boxShadow='var(--shadow-sm)' }}>
                  <span style={{ color:'#f97316', marginRight:6, fontSize:11 }}>→</span>{q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display:'flex', flexDirection:'column' }}>
            {messages.map((msg) => {
              const isUser = msg.role === 'user'
              return (
                <div key={msg.id} style={{ display:'flex', justifyContent:isUser?'flex-end':'flex-start',
                  gap:10, alignItems:'flex-end', animation:'fadeInUp .28s ease', marginBottom:14 }}>
                  {!isUser && (
                    <div style={{ width:34, height:34, borderRadius:'50%',
                      background:'linear-gradient(135deg,#f97316,#f59e0b)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontSize:16, flexShrink:0, boxShadow:'0 3px 10px #f9731640' }}>🤖</div>
                  )}
                  <div style={{
                    maxWidth:'75%',
                    borderRadius: isUser ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
                    padding:'12px 16px',
                    background: isUser ? 'linear-gradient(135deg,#f97316,#f59e0b)' : '#fff',
                    color: isUser ? '#fff' : 'var(--text-primary)',
                    border: isUser ? 'none' : '1px solid var(--card-border)',
                    boxShadow: isUser ? '0 4px 16px #f9731635' : 'var(--shadow-sm)',
                    fontSize:14, lineHeight: lang === 'hi' ? 1.9 : 1.6,
                  }}>
                    {isUser ? msg.content : <MsgText text={msg.content} />}
                  </div>
                  {isUser && (
                    <div style={{ width:34, height:34, borderRadius:'50%',
                      background:'linear-gradient(135deg,#e2e8f0,#cbd5e1)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontSize:16, flexShrink:0 }}>👤</div>
                  )}
                </div>
              )
            })}
            {loading && (
              <div style={{ display:'flex', gap:10, alignItems:'flex-end', marginBottom:14, animation:'fadeInUp .28s ease' }}>
                <div style={{ width:34, height:34, borderRadius:'50%',
                  background:'linear-gradient(135deg,#f97316,#f59e0b)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:16, flexShrink:0, boxShadow:'0 3px 10px #f9731640' }}>🤖</div>
                <div style={{ background:'#fff', border:'1px solid var(--card-border)',
                  borderRadius:'20px 20px 20px 5px', padding:'14px 18px',
                  boxShadow:'var(--shadow-sm)', display:'flex', gap:5, alignItems:'center' }}>
                  {[0,160,320].map((delay, i) => (
                    <div key={i} style={{ width:8, height:8, borderRadius:'50%',
                      background:'linear-gradient(135deg,#f97316,#f59e0b)',
                      animation:`typingDot 1.1s ${delay}ms ease-in-out infinite` }} />
                  ))}
                  <span style={{ fontSize:11, color:'var(--text-faint)', marginLeft:6, fontStyle:'italic' }}>{t.thinking}</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Quick chips */}
      {hasMsgs && (
        <div style={{ padding:'6px 20px 8px', display:'flex', gap:7, overflowX:'auto',
          flexShrink:0, borderTop:'1px solid #f0f4ff' }}>
          {QQ.slice(0,6).map((q, i) => (
            <button key={i} onClick={() => sendMessage(q)}
              style={{ flexShrink:0, padding:'5px 14px', background:'#fff7ed',
                border:'1px solid #fed7aa', borderRadius:100, fontSize:11,
                color:'#c2410c', cursor:'pointer', whiteSpace:'nowrap', fontWeight:600, transition:'all .15s' }}
              onMouseEnter={(e)=>{ e.currentTarget.style.background='#ffedd5'; e.currentTarget.style.borderColor='#fb923c' }}
              onMouseLeave={(e)=>{ e.currentTarget.style.background='#fff7ed'; e.currentTarget.style.borderColor='#fed7aa' }}>
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding:'10px 18px 14px', background:'#fff',
        borderTop:'1px solid var(--card-border)', flexShrink:0,
        boxShadow:'0 -1px 8px rgba(15,23,42,.04)' }}>
        <div style={{ display:'flex', gap:8, alignItems:'flex-end',
          background:'var(--surface)', border:'1.5px solid var(--card-border)',
          borderRadius:24, padding:'8px 10px 8px 16px', transition:'border-color .2s,box-shadow .2s' }}
          onFocusCapture={(e)=>{ e.currentTarget.style.borderColor='#fdba74'; e.currentTarget.style.boxShadow='0 0 0 3px #f9731618' }}
          onBlurCapture={(e)=>{ e.currentTarget.style.borderColor='var(--card-border)'; e.currentTarget.style.boxShadow='none' }}>
          <textarea ref={textareaRef} rows={1} value={input}
            onChange={(e)=>{ setInput(e.target.value); autoResize(e.target) }}
            onKeyDown={handleKeyDown} placeholder={t.placeholder}
            style={{ flex:1, background:'transparent', border:'none', outline:'none',
              fontSize:14, color:'var(--text-primary)', resize:'none', minHeight:24, maxHeight:120,
              lineHeight: lang === 'hi' ? 1.9 : 1.6 }} />
          <div style={{ display:'flex', gap:4, alignItems:'flex-end', paddingBottom:2 }}>
            <button onClick={startVoice} title={listening ? 'Stop' : 'Voice input'}
              style={{ padding:8, borderRadius:12, border:'none', cursor:'pointer', transition:'all .15s',
                background:listening ? '#fee2e2' : 'transparent', color:listening ? '#ef4444' : 'var(--text-faint)',
                display:'flex', alignItems:'center' }}>
              {listening ? <MicOff size={15} /> : <Mic size={15} />}
            </button>
            <button onClick={() => sendMessage()} disabled={!canSend}
              style={{ padding:'8px 10px', borderRadius:14, border:'none', cursor:canSend?'pointer':'not-allowed',
                transition:'all .2s ease', display:'flex', alignItems:'center',
                background: canSend ? 'linear-gradient(135deg,#f97316,#f59e0b)' : '#e2e8f0',
                color: canSend ? '#fff' : 'var(--text-faint)',
                boxShadow: canSend ? '0 3px 12px #f9731640' : 'none' }}
              onMouseEnter={(e)=>{ if(canSend) e.currentTarget.style.transform='scale(1.08)' }}
              onMouseLeave={(e)=>{ e.currentTarget.style.transform='scale(1)' }}>
              <Send size={14} />
            </button>
          </div>
        </div>
        <div style={{ textAlign:'center', fontSize:11, color:'#cbd5e1', marginTop:8 }}>
          {t.footer}{' '}
          <a href="https://eci.gov.in" target="_blank" rel="noreferrer" style={{ color:'#94a3b8' }}>eci.gov.in</a>
        </div>
      </div>
    </div>
  )
}
