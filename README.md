# Swasthya Saathi AI — *Speak. We Care.*

A mobile-first, voice-driven conversational healthcare assistant built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, the **Web Speech API**, and **Speech Synthesis** — designed for rural users, elderly users, low-literacy users, visually impaired users, and regional language speakers across India.

> **Zero API Keys & Privacy-First:** Works completely offline/client-side without external AI APIs or backend servers. Session state stays strictly in `sessionStorage`, and the app never asks for or stores Aadhaar, PAN, or government identity numbers.

---

## Supported Languages & Voice Locales

Speech recognition (`SpeechRecognition`) and speech output (`SpeechSynthesisUtterance`) automatically synchronize to the active locale:

| Language | Native Name | Locale |
| --- | --- | --- |
| English | English | `en-IN` |
| Hindi | हिन्दी | `hi-IN` |
| Bengali | বাংলা | `bn-IN` |
| Odia | ଓଡ଼ିଆ | `or-IN` |
| Tamil | தமிழ் | `ta-IN` |
| Telugu | తెలుగు | `te-IN` |
| Marathi | मराठी | `mr-IN` |

---

## Core Capabilities

- **Conversational Voice State Machine:** Strict `IDLE → LISTENING → PROCESSING → SPEAKING` lifecycle with tap-to-interrupt voice cancellation and zero speech loops.
- **Multilingual Natural Intent & Confirmation Detection:** Recognizes regional symptoms, confirmations (`हाँ`, `ठीक है`, `হ্যাঁ`, `ଠିକ୍ ଅଛି`, `ஆம்`, `అవును`, `होय`, `yes`, `ok`), rejections (`नहीं`, `না`, `ନା`, `இல்லை`, `కాదు`, `नाही`, `no`), and instant language switching (`Change language`, `भाषा बदलो`, `ଭାଷା ବଦଳାନ୍ତୁ`, etc.) without page reloads.
- **Emergency Override:** Immediate detection of urgent warning phrases in all 7 languages opens emergency helplines (`112` / `108`) with zero confirmation delay.
- **Doctor Finder & Demo Booking:** Multi-step specialty and area search with doctor details, consultation fees, distances, clinic timings, and demo appointment booking.
- **My Medicines & Spoken Reminders:** Daily medicine checklist plus natural-language reminder scheduling (`"Tomorrow at 10 AM"`, `"कल सुबह 10 बजे"`, etc.) with active audio alerts.
- **Report Explainer:** Plain-language sample blood report explanations (Hemoglobin, Fasting Glucose, Platelets, Cholesterol) with educational disclaimers.
- **Women's Health Tracker:** Cycle length and next-period date estimation with localized date formatting and comfort check-ins.

---

## Medical Safety Guardrails

- All healthcare guidance uses **predefined, vetted copy** in all 7 languages.
- Never diagnoses conditions, prescribes medications, alters dosages, estimates disease risk, or claims emergency services were dispatched automatically.
- Always includes localized guidance reminding users to consult a doctor.

---

## Quick Start

### Option 1: Run with Docker Compose (Recommended)

No `.env` file or API keys are required:

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000) in a Web Speech API-compatible browser (such as Chrome or Edge).

### Option 2: Run Locally with Node.js

**Prerequisites:** Node.js 20+ and npm

```bash
npm install
npm run dev
```

The development server runs at [http://localhost:3000](http://localhost:3000).

### Build & Type-Check

```bash
npm run lint
npm run build
```

---

## Project Structure

```text
src/
├── components/        # Accessible voice bar, chat UI, emergency view, reminder banner
├── config/            # Localized strings, voice prompts, confirmation dictionaries
├── context/           # Centralized LanguageContext provider
├── data/              # Predefined symptom guidance, sample doctors, medicines, reports
├── hooks/             # useVoiceEngine (Web Speech + TTS) and useReminders
├── services/          # VoiceLocaleManager, TranslationService, Intent & Persistence services
├── types/             # TypeScript interfaces and Flow/Intent types
└── utils/             # Multilingual intent engine, conversation state machine, date parser, storage
```
