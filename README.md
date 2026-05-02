# 🗳️ AI Election Assistant — India

> A production-quality, AI-powered civic education web application for Indian elections.

---

## 🚀 Quick Start (3 steps)

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Add your API key
```bash
# Rename the example env file
cp .env.example .env
```
Then open `.env` and replace `sk-ant-YOUR_KEY_HERE` with your real Anthropic API key.
Get a key at: https://console.anthropic.com/

### Step 3 — Run the app
```bash
npm run dev
```
Open your browser at **http://localhost:3000**

---

## 📁 Project Structure

```
election-assistant/
├── public/
│   └── vote.svg                  # App favicon
├── src/
│   ├── components/
│   │   ├── ChatSection.jsx       # AI chat interface (main feature)
│   │   ├── VotingSection.jsx     # Step-by-step voting guide
│   │   ├── TimelineSection.jsx   # Interactive election timeline
│   │   ├── FirstVoterSection.jsx # First-time voter guide
│   │   ├── SchemesSection.jsx    # Government schemes explorer
│   │   ├── PartiesSection.jsx    # Political parties (neutral)
│   │   └── MsgText.jsx           # Markdown-lite AI response renderer
│   ├── data/
│   │   ├── votingSteps.js        # 7-step voting process data
│   │   ├── timelinePhases.js     # 8 election phases data
│   │   ├── schemes.js            # 6 government schemes data
│   │   ├── parties.js            # 6 political parties data
│   │   └── quickQuestions.js     # Predefined chat questions
│   ├── utils/
│   │   └── claudeApi.js          # Claude API integration + system prompt
│   ├── App.jsx                   # Root layout — sidebar + routing
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles + animations
├── index.html                    # HTML entry (fonts loaded here)
├── vite.config.js                # Vite + proxy config
├── package.json
├── .env.example                  # → rename to .env and add API key
└── .gitignore
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🤖 AI Chat | Claude-powered, context-aware, persistent chat history |
| ⚡ Simple Mode | ELI5 responses — perfect for first-time voters |
| 🔬 Detailed Mode | Comprehensive, structured explanations |
| 🎙️ Voice Input | Web Speech API (Chrome/Edge) |
| 💾 Chat Persistence | localStorage — history survives page refresh |
| 🗳️ Voting Guide | 7-step expandable cards with tips |
| 📅 Election Timeline | 8 interactive phases with nav |
| 👤 First-Time Voter | 3-tab guide: docs, process, tips |
| 🏛️ Schemes | 6 government schemes with eligibility |
| 🏛️ Parties | 6 parties — 100% neutral, factual only |
| 📱 Responsive | Works on mobile, tablet, desktop |

---

## 🔑 API Key Setup

1. Go to https://console.anthropic.com/
2. Create an account and generate an API key
3. Copy `.env.example` to `.env`
4. Paste your key as `VITE_ANTHROPIC_API_KEY=sk-ant-...`

> **How the proxy works:** Vite proxies `/api/claude` requests to `api.anthropic.com` during development. This prevents CORS errors and keeps your key server-side. For production, replace the proxy with a proper backend endpoint.

---

## 🏗️ Build for Production

```bash
npm run build
# Output in ./dist folder — deploy to Vercel, Netlify, or any static host
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
# Set VITE_ANTHROPIC_API_KEY as an environment variable in Vercel dashboard
```

> ⚠️ **Important:** For production, move the API call to a serverless function so your API key is never exposed in the browser bundle.

---

## 🧰 Tech Stack

- **React 18** — UI framework
- **Vite 5** — build tool + dev proxy
- **lucide-react** — icon library
- **Claude claude-sonnet-4-20250514** — AI model (Anthropic)
- **Google Fonts** — Sora + Nunito Sans
- **localStorage** — chat persistence
- **Web Speech API** — voice input

---

## 📋 IntelliJ Setup Tips

1. Open the `election-assistant/` folder as the project root in IntelliJ IDEA
2. IntelliJ should auto-detect it as a Node.js project
3. Open the Terminal tab → run `npm install` then `npm run dev`
4. For the best experience, install the **Vite** and **React** IntelliJ plugins

---

## ⚖️ Disclaimer

This application is for **educational purposes only**. All political party information is sourced from publicly available official records and manifestos. No political bias, endorsement, or opinion is expressed or implied. Always verify election information with official ECI sources at eci.gov.in.
