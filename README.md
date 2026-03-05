# Manthana.AI 🔥

**A Multi-Agent Debate & Reasoning Arena**

> Five specialized AI agents with distinct reasoning personas debate any complex topic in real-time. A meta-synthesizer then analyzes the full debate and produces a structured final verdict.

![Python](https://img.shields.io/badge/Python-3.10+-blue?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-AI-4285F4?logo=google&logoColor=white)
![WebSocket](https://img.shields.io/badge/WebSocket-Real--time-green)

---

## 🎭 The Five Personas

| Persona | Emoji | Role |
|---------|-------|------|
| **Contrarian** | 🔴 | Challenges every assumption with intellectual precision |
| **Optimist** | 🟢 | Finds opportunity in every problem, pushes toward solutions |
| **Scientist** | 🔵 | Evidence-driven, demands data and logical rigor |
| **Ethicist** | 🟡 | Examines human impact, fairness, and moral tradeoffs |
| **Devil's Advocate** | 🟣 | Argues the uncomfortable position to stress-test ideas |

## 🔄 How the Debate Works

```
Round 1 → All 5 agents respond to the topic independently
    ↓
Round 2 → All 5 agents respond to each other's Round 1 arguments
    ↓
Synthesis → Meta-synthesizer produces structured JSON verdict
```

### Verdict Output
- **Strongest Insight** — The most powerful point from the debate
- **Most Overlooked Point** — What was underexplored
- **Final Verdict** — Balanced, nuanced conclusion
- **Confidence Score** — 0-100 rating
- **Winning Persona** — Who made the strongest case
- **Argument Scores** — Individual 0-100 scores per persona

## 🛠️ Tech Stack

### Backend
- **FastAPI** — High-performance Python web framework
- **WebSockets** — Real-time streaming of debate arguments
- **Google Gemini AI** — Powers agent reasoning (with demo mode fallback)
- **Async Python** — Custom orchestrator for debate flow

### Frontend
- **React 18** — Component-based UI
- **Framer Motion** — Cinematic animations
- **Tailwind CSS** — Utility-first styling
- **WebSocket API** — Native browser real-time connection
- **Google Fonts** — Playfair Display, Inter, DM Mono

## 🚀 Local Setup

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm

### 1. Clone the Repository
```bash
git clone https://github.com/rah-ai/Manthana.AI.git
cd Manthana.AI
```

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY (or leave blank for demo mode)
python main.py
```
Server starts at `http://localhost:8000`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
App opens at `http://localhost:5173`

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | No | Google Gemini API key. Get free at [aistudio.google.com](https://aistudio.google.com). If not set, app runs in demo mode. |

## 🎨 Design Philosophy

- **Editorial, not generic** — Warm earthy tones, serif headings, handcrafted feel
- **Cinematic animations** — Smooth Framer Motion transitions throughout
- **Dark + Light themes** — Full theme system with instant toggle
- **Responsive** — Works on mobile, tablet, and desktop
- **No AI clichés** — No glowing orbs, no neon, no generic robot imagery

## 📋 Resume Bullet Points

- Designed and built a full-stack multi-agent debate platform with **5 specialized AI personas** using **Google Gemini**, streaming arguments in real-time via **WebSockets**
- Implemented a custom **async orchestration engine** coordinating sequential and parallel AI agent execution with automatic rate limiting and graceful degradation
- Built a production-grade **React 18** frontend with **Framer Motion** animations, dark/light theme system, and editorial design aesthetic using **Tailwind CSS**
- Engineered a **meta-synthesis pipeline** that analyzes multi-round debate transcripts and produces structured verdicts with individual argument scoring (coherence, relevance, novelty, persuasiveness)
- Implemented **intelligent fallback system** that seamlessly switches between live AI and demo mode, ensuring zero-downtime user experience regardless of API availability

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.
