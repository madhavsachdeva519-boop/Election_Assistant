# 🗳️ AI Election Assistant — India

> A premium, bilingual (English / हिंदी), AI-powered civic education web application for Indian elections — built with React + Vite + Groq AI.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Groq](https://img.shields.io/badge/AI-Groq%20Llama%203.3-orange)
![License](https://img.shields.io/badge/License-Educational-green)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-election--assistant.vercel.app-brightgreen?logo=vercel&logoColor=white)](https://election-assistant-kappa.vercel.app/)

> 🌐 **Live App:** [https://election-assistant-kappa.vercel.app/](https://election-assistant-kappa.vercel.app/)

---

## 🚀 Quick Start (3 steps)

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Add your API key
```bash
# Copy the example env file
cp .env.example .env
```
Then open `.env` and add your **Groq API key**:
```env
VITE_GROQ_API_KEY=gsk_your_key_here
```
> Get a **free** key at: https://console.groq.com/keys

### Step 3 — Run the app
```bash
npm run dev
```
Open your browser at **http://localhost:3000**

---

## ✨ Features

| Feature | Details |
|---|---|
| 🤖 AI Chat | Groq Llama 3.3 70B — fast, neutral, context-aware |
| 🌐 Bilingual | Instant English ↔ हिंदी switch — no page reload |
| ⚡ Simple Mode | ELI5 responses — perfect for first-time voters |
| 🔬 Detailed Mode | Comprehensive, structured explanations |
| 🎙️ Voice Input | Web Speech API — switches to `hi-IN` in Hindi mode |
| 💾 Chat Persistence | localStorage — history survives page refresh |
| 🗳️ Voting Guide | 7-step expandable cards with pro tips |
| 📅 Election Timeline | 8 interactive phases with glowing progress bar |
| 👤 First-Time Voter | 3-tab guide: documents, process, dos & don'ts |
| 🏛️ Gov. Schemes | 6 central schemes with eligibility & benefits |
| 🏛️ Parties | 6 parties — 100% neutral, factual only |
| 📱 Responsive | Mobile, tablet & desktop ready |
| 🎨 Premium UI | Glassmorphism, animations, dark navy sidebar |

---

## 📁 Project Structure

```
election-assistant/
├── public/
│   └── vote.svg                      # App favicon
├── src/
│   ├── components/
│   │   ├── ChatSection.jsx           # AI chat — Groq integration, bilingual
│   │   ├── VotingSection.jsx         # 7-step voting guide (EN + HI)
│   │   ├── TimelineSection.jsx       # 8-phase election timeline (EN + HI)
│   │   ├── FirstVoterSection.jsx     # First-time voter guide (EN + HI)
│   │   ├── SchemesSection.jsx        # Government schemes (EN + HI)
│   │   ├── PartiesSection.jsx        # Political parties — neutral
│   │   └── MsgText.jsx               # Markdown-lite AI response renderer
│   ├── context/
│   │   └── LangContext.jsx           # Global language state (React Context)
│   ├── data/
│   │   ├── translations.js           # All UI strings in English + Hindi
│   │   ├── votingSteps.js            # 7-step voting data (English)
│   │   ├── votingStepsHi.js          # 7-step voting data (Hindi)
│   │   ├── timelinePhases.js         # 8 election phases (English)
│   │   ├── timelinePhasesHi.js       # 8 election phases (Hindi)
│   │   ├── schemes.js                # 6 government schemes (English)
│   │   ├── schemesHi.js              # 6 government schemes (Hindi)
│   │   ├── parties.js                # 6 political parties data
│   │   ├── quickQuestions.js         # Chat quick-questions (English)
│   │   └── quickQuestionsHi.js       # Chat quick-questions (Hindi)
│   ├── utils/
│   │   └── groqApi.js                # Groq API — Llama 3.3 70B + system prompt
│   ├── App.jsx                       # Root layout — sidebar, header, lang toggle
│   ├── main.jsx                      # React entry point
│   └── index.css                     # Global styles + CSS variables + animations
├── index.html                        # HTML entry (Sora, Nunito Sans, Noto Devanagari fonts)
├── vite.config.js                    # Vite config (no proxy needed — Groq is CORS-safe)
├── package.json
├── .env.example                      # → copy to .env and add VITE_GROQ_API_KEY
└── .gitignore
```

---

## 🔑 API Key Setup

1. Go to **https://console.groq.com/keys**
2. Sign up for a free account and click **Create API Key**
3. Copy `.env.example` to `.env`
4. Paste your key:

```env
VITE_GROQ_API_KEY=gsk_...your_key_here...
```

> ✅ **No backend proxy needed.** Groq's API supports CORS, so API calls are made directly from the browser — no Vite proxy configuration required.

> ⚠️ **For production deployments**, move the API call to a serverless function (e.g. Vercel Edge Function) so your key is never exposed in the browser bundle.

---

## 🌐 Language Toggle (EN ↔ हिंदी)

The app supports instant bilingual switching with **no page reload**:

- Click the **🇮🇳 हिंदी / 🇬🇧 English** button in the top header
- All UI labels, section headings, content, and quick-question chips switch instantly
- The **AI responds in Hindi** when Hindi mode is active (via Groq system prompt instruction)
- **Voice input** switches to `hi-IN` locale in Hindi mode
- Selected language is **persisted in localStorage** across page refreshes

### How it works
```
LangContext.jsx  →  lang: 'en' | 'hi'  (React Context + localStorage)
translations.js  →  T[lang].section.key  (all UI strings)
*Hi.js files     →  Hindi versions of all data arrays
groqApi.js       →  System prompt injects language instruction
```

---

## 🧰 Tech Stack

| Technology | Role |
|---|---|
| **React 18** | UI framework |
| **Vite 5** | Build tool & dev server |
| **Groq API** | AI backend — `llama-3.3-70b-versatile` |
| **React Context** | Global language state |
| **lucide-react** | Icon library |
| **Google Fonts** | Sora · Nunito Sans · Noto Sans Devanagari |
| **localStorage** | Chat history + language persistence |
| **Web Speech API** | Voice input (Chrome / Edge) |
| **CSS Variables** | Design system tokens + glassmorphism |

---

## 🏗️ Build for Production

```bash
npm run build
# Output in ./dist — deploy to Vercel, Netlify, or any static host
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```
> Add `VITE_GROQ_API_KEY` as an **Environment Variable** in the Vercel project dashboard.

---

## 🖥️ Editor Setup Tips

**VS Code**
- Install the **ES7+ React/Redux/React-Native snippets** extension
- Install **Vite** extension for fast builds

**Built with Antigravity AI**
- This project was fully scaffolded, developed, and refined using **[Antigravity](https://antigravity.dev)** — an AI-powered coding assistant by Google DeepMind
- Antigravity handled component generation, bilingual data structuring, Groq API integration, and UI/UX polish
- No IntelliJ or WebStorm configuration is required — simply open the folder in **VS Code**, run `npm install`, then `npm run dev`

---

## ⚖️ Disclaimer

This application is for **educational purposes only**. All political party and government scheme information is sourced from publicly available official records and manifestos. No political bias, endorsement, or opinion is expressed or implied by this platform. Always verify election information with official ECI sources at **eci.gov.in**.
