import { useState } from 'react'
import { Star } from 'lucide-react'
import { useLang } from '../context/LangContext'
import { T } from '../data/translations'

const DOCS_EN = [
  { icon: '📄', name: 'Proof of Age', required: true,
    examples: ['Birth Certificate', 'Class 10 Marksheet', 'Passport', 'Hospital birth record'] },
  { icon: '🏠', name: 'Proof of Address', required: true,
    examples: ['Aadhaar Card', 'Electricity / Water Bill', 'Bank Passbook', 'Ration Card'] },
  { icon: '📸', name: 'Passport-size Photos', required: true,
    examples: ['2–3 recent photos', 'White or light background', 'Not older than 3 months'] },
  { icon: '🆔', name: 'Aadhaar Card', required: false,
    examples: ['Recommended for faster processing', 'Speeds up EPIC issuance', 'Also valid at polling booth'] },
]

const DOCS_HI = [
  { icon: '📄', name: 'आयु प्रमाण', required: true,
    examples: ['जन्म प्रमाण पत्र', '10वीं की मार्कशीट', 'पासपोर्ट', 'अस्पताल का जन्म रिकॉर्ड'] },
  { icon: '🏠', name: 'पता प्रमाण', required: true,
    examples: ['आधार कार्ड', 'बिजली / पानी का बिल', 'बैंक पासबुक', 'राशन कार्ड'] },
  { icon: '📸', name: 'पासपोर्ट साइज फोटो', required: true,
    examples: ['2-3 हालिया फोटो', 'सफेद या हल्का बैकग्राउंड', '3 महीने से पुरानी नहीं'] },
  { icon: '🆔', name: 'आधार कार्ड', required: false,
    examples: ['तेज प्रक्रिया के लिए अनुशंसित', 'EPIC जारी होने में तेजी', 'मतदान केंद्र पर भी मान्य'] },
]

const STEPS_EN = [
  { n:1, title:'Check your eligibility', desc:'You must be 18 years or older as of January 1st of the qualifying year, be an Indian citizen, and reside in the constituency where you wish to register.' },
  { n:2, title:'Visit nvsp.in or the Voter Helpline App', desc:'Go to the National Voter Service Portal at nvsp.in. Click "Register as New Voter" and select Form 6 (for first-time registrations in a new constituency).' },
  { n:3, title:'Fill Form 6 carefully', desc:'Enter your personal details, address, and upload scanned documents. Every detail must match your official documents exactly — even a small name mismatch causes rejection.' },
  { n:4, title:'Submit and track your application', desc:'After submitting, you receive a reference number. Track your application on the NVSP portal. A Booth Level Officer (BLO) may visit your home for physical verification.' },
  { n:5, title:'Receive your Voter ID (EPIC)', desc:"Once approved, your EPIC card is dispatched by post. You can also instantly download the e-EPIC (digital Voter ID) from the NVSP portal." },
]

const STEPS_HI = [
  { n:1, title:'पात्रता जाँचें', desc:'चालू वर्ष की 1 जनवरी को 18 वर्ष या उससे अधिक आयु, भारतीय नागरिक और उस निर्वाचन क्षेत्र के निवासी होना अनिवार्य है जहाँ आप पंजीकरण कराना चाहते हैं।' },
  { n:2, title:'nvsp.in या वोटर हेल्पलाइन ऐप पर जाएं', desc:'nvsp.in पर जाएं। "नए मतदाता के रूप में पंजीकरण करें" पर क्लिक करें और फॉर्म 6 चुनें (नए निर्वाचन क्षेत्र में पहली बार पंजीकरण के लिए)।' },
  { n:3, title:'फॉर्म 6 ध्यान से भरें', desc:'अपना व्यक्तिगत विवरण, पता दर्ज करें और स्कैन किए गए दस्तावेज़ अपलोड करें। हर विवरण आधिकारिक दस्तावेज़ों से बिल्कुल मेल खाना चाहिए।' },
  { n:4, title:'आवेदन जमा करें और ट्रैक करें', desc:'जमा करने के बाद आपको एक संदर्भ संख्या मिलती है। NVSP पोर्टल पर अपना आवेदन ट्रैक करें। BLO भौतिक सत्यापन के लिए घर आ सकते हैं।' },
  { n:5, title:'वोटर ID (EPIC) प्राप्त करें', desc:'स्वीकृति के बाद आपका EPIC कार्ड डाक से भेजा जाता है। आप NVSP पोर्टल से e-EPIC (डिजिटल वोटर ID) तुरंत डाउनलोड भी कर सकते हैं।' },
]

const TIPS_EN = [
  { ok:true,  tip:'Register early — do not wait until elections are announced.' },
  { ok:true,  tip:'Double-check name spelling — it must match your Aadhaar / school certificate exactly.' },
  { ok:true,  tip:'Download your e-EPIC for instant digital proof of your registration.' },
  { ok:true,  tip:'Keep your reference number safe until your Voter ID is issued.' },
  { ok:false, tip:"Don't register in two places — it's illegal and your vote may be nullified." },
  { ok:false, tip:'Do not submit blurry or old photos — a clear recent photo prevents delays.' },
  { ok:false, tip:"If you move to a new city, update your address — otherwise you'll be struck off the roll." },
]

const TIPS_HI = [
  { ok:true,  tip:'जल्दी पंजीकरण करें — चुनाव की घोषणा का इंतज़ार न करें।' },
  { ok:true,  tip:'नाम की वर्तनी दोबारा जाँचें — यह आधार / स्कूल सर्टिफिकेट से बिल्कुल मेल खानी चाहिए।' },
  { ok:true,  tip:'तत्काल डिजिटल प्रमाण के लिए e-EPIC डाउनलोड करें।' },
  { ok:true,  tip:'वोटर ID जारी होने तक अपना संदर्भ नंबर सुरक्षित रखें।' },
  { ok:false, tip:'दो जगह पंजीकरण न करें — यह गैरकानूनी है और आपका वोट रद्द हो सकता है।' },
  { ok:false, tip:'धुंधली या पुरानी फोटो जमा न करें — साफ हालिया फोटो से देरी नहीं होती।' },
  { ok:false, tip:'नए शहर जाने पर पता अपडेट करें — वरना आपका नाम मतदाता सूची से हट सकता है।' },
]

export default function FirstVoterSection() {
  const { lang } = useLang()
  const t = T[lang].firstvoter
  const [tab, setTab] = useState('docs')

  const DOCS  = lang === 'hi' ? DOCS_HI  : DOCS_EN
  const STEPS = lang === 'hi' ? STEPS_HI : STEPS_EN
  const TIPS  = lang === 'hi' ? TIPS_HI  : TIPS_EN

  const TABS = [
    { id:'docs',  label: t.tab_docs },
    { id:'steps', label: t.tab_steps },
    { id:'tips',  label: t.tab_tips },
  ]

  return (
    <div style={{ maxWidth: 660, margin: '0 auto', padding: '32px 20px' }}>

      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6,
        background: '#ecfdf5', color: '#059669', padding: '4px 12px',
        borderRadius: 100, fontSize: 11, fontWeight: 700, marginBottom: 12,
        border: '1px solid #a7f3d0' }}>
        <Star size={11} fill="#059669" /> {t.badge}
      </div>

      <h1 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 26,
        color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.3 }}>{t.title}</h1>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24,
        lineHeight: lang === 'hi' ? 1.9 : 1.65 }}>{t.subtitle}</p>

      {/* Eligibility banner */}
      <div style={{ background: 'linear-gradient(135deg,#059669,#14b8a6)',
        borderRadius: 20, padding: '20px 24px', color: '#fff', marginBottom: 24,
        position: 'relative', overflow: 'hidden', boxShadow: '0 8px 24px #05966940' }}>
        <div style={{ position: 'absolute', top:-30, right:-30, width:120, height:120,
          borderRadius:'50%', background:'rgba(255,255,255,.08)', pointerEvents:'none' }} />
        <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 8, position: 'relative' }}>{t.eligTitle}</div>
        <div style={{ fontSize: 13, opacity: 0.93, lineHeight: lang === 'hi' ? 1.9 : 1.75, position: 'relative' }}>
          {t.eligDesc}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 7, marginBottom: 22 }}>
        {TABS.map((tb) => (
          <button key={tb.id} onClick={() => setTab(tb.id)} style={{
            flex: 1, padding: '10px 0', borderRadius: 14, border: 'none', cursor: 'pointer',
            fontSize: 12, fontWeight: 700, transition: 'all .18s ease',
            background: tab === tb.id ? 'linear-gradient(135deg,#f97316,#f59e0b)' : '#fff',
            color: tab === tb.id ? '#fff' : 'var(--text-muted)',
            boxShadow: tab === tb.id ? '0 4px 14px #f9731644' : 'var(--shadow-sm)',
            transform: tab === tb.id ? 'translateY(-1px)' : 'none',
          }}>{tb.label}</button>
        ))}
      </div>

      {tab === 'docs' && (
        <div style={{ animation: 'fadeInUp .22s ease' }}>
          {DOCS.map((doc, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid var(--card-border)',
              borderRadius: 18, padding: '16px 18px', marginBottom: 10,
              display: 'flex', gap: 14, boxShadow: 'var(--shadow-sm)', transition: 'box-shadow .18s' }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow='var(--shadow-md)' }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow='var(--shadow-sm)' }}>
              <span style={{ fontSize: 30, flexShrink: 0 }}>{doc.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-primary)' }}>{doc.name}</span>
                  <span style={{ fontSize: 10, padding: '2px 9px', borderRadius: 100, fontWeight: 700,
                    background: doc.required ? '#fee2e2' : '#f1f5f9',
                    color: doc.required ? '#dc2626' : 'var(--text-muted)' }}>
                    {doc.required ? t.required : t.optional}
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {doc.examples.map((ex, j) => (
                    <span key={j} style={{ fontSize: 11, background: 'var(--surface)',
                      border: '1px solid var(--card-border)', borderRadius: 8,
                      padding: '3px 10px', color: 'var(--text-muted)' }}>{ex}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'steps' && (
        <div style={{ animation: 'fadeInUp .22s ease' }}>
          {STEPS.map((step, idx) => (
            <div key={step.n} style={{ background: '#fff', border: '1px solid var(--card-border)',
              borderRadius: 18, padding: '16px 18px', marginBottom: 10,
              display: 'flex', gap: 14, boxShadow: 'var(--shadow-sm)',
              animation: `fadeInUp .22s ${idx*60}ms ease both` }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%',
                background: 'linear-gradient(135deg,#f97316,#f59e0b)',
                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: 14, flexShrink: 0, boxShadow: '0 3px 10px #f9731640' }}>
                {step.n}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-primary)', marginBottom: 5 }}>
                  {step.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)',
                  lineHeight: lang === 'hi' ? 1.9 : 1.75 }}>{step.desc}</div>
              </div>
            </div>
          ))}
          <div style={{ background: '#eef2ff', border: '1px solid #c7d2fe',
            borderRadius: 14, padding: '13px 16px', marginTop: 4 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#4338ca' }}>
              {t.applyAt}{' '}
              <a href="https://nvsp.in" target="_blank" rel="noreferrer"
                style={{ color: '#6366f1', textDecoration: 'none' }}>nvsp.in</a>
              {' '}{t.applyLinks}
            </div>
          </div>
        </div>
      )}

      {tab === 'tips' && (
        <div style={{ animation: 'fadeInUp .22s ease' }}>
          <div style={{ fontWeight: 700, fontSize: 11, color: 'var(--text-faint)',
            marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1.2 }}>{t.doThis}</div>
          {TIPS.filter((tp) => tp.ok).map((tp, i) => (
            <div key={i} style={{ background: '#f0fdf4', border: '1px solid #bbf7d0',
              borderRadius: 14, padding: '12px 16px', marginBottom: 8,
              display: 'flex', gap: 12, alignItems: 'flex-start',
              animation: `fadeInUp .22s ${i*60}ms ease both` }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>✅</span>
              <span style={{ fontSize: 13, color: '#166534',
                lineHeight: lang === 'hi' ? 1.9 : 1.7 }}>{tp.tip}</span>
            </div>
          ))}
          <div style={{ fontWeight: 700, fontSize: 11, color: 'var(--text-faint)',
            margin: '20px 0 12px', textTransform: 'uppercase', letterSpacing: 1.2 }}>{t.avoid}</div>
          {TIPS.filter((tp) => !tp.ok).map((tp, i) => (
            <div key={i} style={{ background: '#fffbeb', border: '1px solid #fde68a',
              borderRadius: 14, padding: '12px 16px', marginBottom: 8,
              display: 'flex', gap: 12, alignItems: 'flex-start',
              animation: `fadeInUp .22s ${i*60}ms ease both` }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>⚠️</span>
              <span style={{ fontSize: 13, color: '#92400e',
                lineHeight: lang === 'hi' ? 1.9 : 1.7 }}>{tp.tip}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
