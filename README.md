# DevScribe

An AI Developer Assistant for modern framework syntaxes and breaking changes. DevScribe uses a RAG pipeline (Pinecone vector store + HuggingFace embeddings + OpenRouter LLM) to answer technical questions with sourced, formatted responses.

## Features

- **RAG-Powered Q&A** — Retrieves relevant documentation context from Pinecone and generates accurate answers using Nemotron-3-Ultra
- **Markdown Responses** — Formatted output with syntax-highlighted code blocks via `react-markdown`
- **Source Attribution** — Document source badges show which references were used
- **Quick Prompt Suggestions** — Side drawer with common migration and update queries
- **Copy to Clipboard** — One-click copy on code blocks
- **Dark Mode UI** — Developer-tool aesthetic with a code-dark + run-green palette

## Architecture

```
┌─────────────┐     POST /api/chat     ┌──────────────┐
│  Frontend   │ ◄─────────────────────► │   Backend    │
│  (Vite +    │                          │  (FastAPI)   │
│   React)    │                          │              │
│  Port 5173  │                          │  Port 8000   │
└─────────────┘                          └──────┬───────┘
                                                │
                          ┌─────────────────────┼─────────────────────┐
                          ▼                     ▼                     ▼
                   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
                   │  Pinecone    │    │  HuggingFace │    │   OpenRouter │
                   │  (Vector DB) │    │  (Embeddings)│    │   (LLM)      │
                   └──────────────┘    └──────────────┘    └──────────────┘
```

- **Backend**: FastAPI deployed to Render
- **Frontend**: React + Vite + Tailwind CSS deployed to Vercel
- **Design System**: UI/UX Pro Max — Developer Tool / IDE palette with AI-Native UI chat patterns

## Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- npm

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your Pinecone and OpenRouter API keys
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`.

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env if your backend is on a different URL
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## Environment Variables

### Backend (`.backend/.env`)

| Variable | Description |
|---|---|
| `PINECONE_API_KEY` | Pinecone API key for vector database access |
| `OPENROUTER_API_KEY` | OpenRouter API key for LLM access |

### Frontend (`.frontend/.env`)

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Base URL for the backend API (default: `http://localhost:8000`) |

## Deployment

### Backend (Render)

1. Connect your GitHub repo to Render
2. Set the build command: `pip install -r requirements.txt`
3. Set the start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables `PINECONE_API_KEY` and `OPENROUTER_API_KEY` in the Render dashboard

### Frontend (Vercel)

1. Import the project in Vercel
2. Set the build command: `npm run build`
3. Set the output directory: `dist`
4. Add environment variable `VITE_API_BASE_URL` pointing to your Render backend URL

## Design System

DevScribe uses the **UI/UX Pro Max** design system with the following tokens:

- **Palette**: Developer Tool / IDE (dark-first)
  - Background: `#0F172A`, Surface: `#1B2336`
  - Primary: `#1E293B`, Accent (run green): `#22C55E`
  - Foreground: `#F8FAFC`, Muted: `#94A3B8`
- **Typography**: JetBrains Mono (code) + IBM Plex Sans (UI)
- **Chat Patterns**: AI-Native UI with streaming indicators, typing dots, and source badges
- **Icons**: Lucide React