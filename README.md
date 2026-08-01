<div align="center">

<img src="./frontend/src/assets/devscribe-badge.png" alt="DevScribe Metallic Badge" width="600" style="border-radius: 16px; box-shadow: 0 10px 30px rgba(6,182,212,0.3);" />

# DevScribe
### *Smart AI Documentation & Framework Syntax Assistant*

[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Pinecone](https://img.shields.io/badge/Pinecone_DB-000000?style=for-the-badge&logo=pypy&logoColor=cyan)](https://www.pinecone.io/)
[![LangChain](https://img.shields.io/badge/LangChain_v0.3-1C3C3C?style=for-the-badge&logo=chainlink)](https://www.langchain.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

---

</div>

**DevScribe** is a developer documentation AI assistant designed to answer complex framework syntaxes, breaking changes, and migration questions. Powered by a retrieval-augmented generation (RAG) pipeline, DevScribe indexes technical documentation in **Pinecone**, processes queries with **HuggingFace Embeddings**, and generates responses via **OpenRouter LLMs**.

---

## ✨ Features

- 💎 **Metallic Splash Loading Screen** — Interactive splash screen with progress bar and RAG status initialization featuring the custom DevScribe metallic pin badge.
- ⚡ **RAG-Powered Q&A** — Context-aware technical answers verified against indexed vector documentation (`langchain_v3`, `pydantic_v2`, `fastapi_latest`, `nextjs_app_router`).
- 🎨 **Pro Glassmorphism UI** — Built with Tailwind CSS, custom neon cyan/purple gradient glows, ambient radial lighting, and IDE aesthetics.
- 📜 **Multi-Session Chat Threads** — Persisted conversation threads in `localStorage` with active switching, thread naming, and deletion.
- 📑 **Source Citations & Interactive Badges** — Collapsible source drawers revealing exact document filenames and path attribution.
- 💻 **Markdown & Code Toolbar** — Clean code block headers with language tags, line formatting, and one-click code copy feedback.
- 📥 **Export Chat History** — Download conversation histories as clean `.md` Markdown files.
- 🎛️ **Collapsible Navigation Sidebar** — Smooth slide-out sidebar for desktop and mobile devices.

---

## 🏗️ Architecture

```
┌─────────────────┐       POST /api/chat       ┌─────────────────┐
│   Frontend      │ ◄────────────────────────► │     Backend     │
│ (React + Vite)  │                            │    (FastAPI)    │
│  Port 5173      │                            │    Port 8000    │
└─────────────────┘                            └────────┬────────┘
                                                        │
                      ┌─────────────────────────────────┼─────────────────────────────────┐
                      ▼                                 ▼                                 ▼
           ┌─────────────────────┐           ┌─────────────────────┐           ┌─────────────────────┐
           │ Pinecone Vector DB  │           │ HuggingFace Models  │           │   OpenRouter API    │
           │  (Index: devscribe) │           │ (all-MiniLM-L6-v2)  │           │  (Nemotron Ultra)   │
           └─────────────────────┘           └─────────────────────┘           └─────────────────────┘
```

- **Backend**: FastAPI + LangChain + Pinecone VectorStore + HuggingFace Embeddings + OpenRouter
- **Frontend**: React 19 + Vite + Tailwind CSS + Lucide Icons + React Markdown
- **Design System**: IDE Dark Theme (`#090d16`), glassmorphism panels, and neon cyan glow tokens (`#06b6d4`)

---

## 🚀 Quick Start

### Prerequisites

- **Python**: 3.10 or higher
- **Node.js**: 18.0 or higher
- **npm**: 9.0 or higher

---

### 1. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Create virtual environment (optional)
python -m venv venv
# Windows: venv\Scripts\activate
# Linux/macOS: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
# Ensure PINECONE_API_KEY and OPENROUTER_API_KEY are set in backend/.env

# Start FastAPI dev server
uvicorn main:app --reload
```

The backend server will run at: `http://localhost:8000`.

---

### 2. Frontend Setup

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```

The web application will open at: `http://localhost:5173`.

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|---|---|---|
| `PINECONE_API_KEY` | Yes | Pinecone vector database key |
| `OPENROUTER_API_KEY` | Yes | OpenRouter API key for LLM inference |

### Frontend (`frontend/.env`)

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8000` | Backend API URL |

---

## 📦 Deployment

### Backend (Render / Railway)

1. Connect repository to Render or Railway.
2. Build command: `pip install -r requirements.txt`
3. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Set environment variables `PINECONE_API_KEY` and `OPENROUTER_API_KEY`.

### Frontend (Vercel / Netlify)

1. Connect repository to Vercel.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Set `VITE_API_BASE_URL` to your production backend URL.

---
