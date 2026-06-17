# Ultimate RAG Engine

Welcome to the **Ultimate RAG Engine**! This project is a next-generation, multi-tenant AI Knowledge Engine. It combines the local-first, privacy-focused nature of personal tools with enterprise-grade capabilities like GraphRAG, Long-Term Memory, and Triple-Fusion Search.

## 🌟 Key Features
- **Modern Stack**: Next.js (React) Frontend + FastAPI (Python) Backend + GraphQL API.
- **Triple-Fusion Search**: Fuses Dense (Vector), Sparse (BM25), and Knowledge Graph results using Reciprocal Rank Fusion (RRF).
- **GraphRAG & Semantic Chunking**: Uses embedding-based topic shifts for perfect chunking and extracts Entities/Relationships for Knowledge Graphs.
- **Agentic Memory**: Long-Term User Context and Hypothetical Document Embeddings (HyDE) for better reasoning.
- **PostgreSQL + pgvector**: Unified database for both relational data (Users, Workspaces) and 1536-dimensional AI embeddings.

---

## 📁 Repository Structure
```
d:\RAG LOCAL\
├── apps/
│   ├── backend/        # FastAPI + Strawberry GraphQL Server
│   └── frontend/       # Next.js 15 App Router + Apollo Client
├── packages/
│   └── core/           # Shared AI Core (Chunker, Retrieval, Agents, GraphRAG)
├── docker-compose.yml  # Spins up PostgreSQL with pgvector
└── README.md           # This file
```

---

## 🚀 First-Time Configuration & Startup Guide

Follow these steps to configure and run the Ultimate RAG Engine on your local machine.

### Prerequisites
Before you start, ensure you have the following installed:
1. **Docker Desktop** (To run the PostgreSQL database)
2. **Python 3.11+** (For the AI Backend)
3. **Node.js 20+** & npm (For the Next.js Frontend)

### Step 1: Start the Database (PostgreSQL)
We use Docker to instantly spin up a Postgres database pre-configured with the `pgvector` extension.
1. Open a terminal and navigate to the project root:
   ```bash
   cd "d:\RAG LOCAL"
   ```
2. Start the database in the background:
   ```bash
   docker-compose up -d
   ```
   *(This exposes Postgres on `localhost:5432` with user/pass `postgres/postgres` and database `neorag`)*.

### Step 2: Start the AI Backend (FastAPI + GraphQL)
1. Open a *new* terminal and navigate to the backend folder:
   ```bash
   cd "d:\RAG LOCAL\apps\backend"
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv .venv
   # On Windows:
   .venv\Scripts\activate
   # On Mac/Linux:
   source .venv/bin/activate
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   *(The backend is now running at `http://localhost:8000`. You can visit `http://localhost:8000/graphql` to explore the GraphQL playground.)*

### Step 3: Start the Modern Frontend (Next.js)
1. Open a *third* terminal and navigate to the frontend folder:
   ```bash
   cd "d:\RAG LOCAL\apps\frontend"
   ```
2. Install the Node modules (if not already installed):
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   *(The frontend is now running at `http://localhost:3000`)*.

---

## 🧠 AI Models & Configuration

The Ultimate RAG Engine is designed to be **Model Agnostic**. You configure your models using a `.env` file inside the `apps/backend/` directory.

### 1. Large Language Models (LLMs)
The system uses a **Dual-Tier Model Setup**:
- **Ops Model** (Small/Fast): Used for Query Decomposition, CRAG Grading, and GraphRAG entity extraction. (e.g., `qwen2.5:3b` via Ollama).
- **Reasoning Model** (Large/Smart): Used for generating the final answer with citations and synthesizing the Knowledge Graph. (e.g., `qwen2.5:7b` via Ollama, or `gpt-4o` via OpenAI).

### 2. Embedding Models
- **Where it is used**: In `packages/core/chunker.py` for Semantic Topic-Shift Chunking, and to generate the vectors stored in PostgreSQL (`pgvector`).
- **Default**: `BAAI/bge-small-en-v1.5` or `Qwen/Qwen3-Embedding-0.6B`.

### 3. Reranker Models
- **Where it is used**: In `packages/core/retrieval.py`. After the initial fast search (Vector + BM25), the cross-encoder reranker scores the context relevance before applying MMR diversification.
- **Default**: `BAAI/bge-reranker-base`.

### Setup your `.env` (Backend)
Create a `.env` file in `apps/backend/`:
```env
LLM_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OPS_MODEL_NAME=qwen2.5:3b
REASONING_MODEL_NAME=qwen2.5:7b

EMBEDDING_MODEL=BAAI/bge-small-en-v1.5
RERANKER_MODEL=BAAI/bge-reranker-base
```

---

## 💡 How to Use It

1. Open your browser and go to **`http://localhost:3000`**.
2. You will see the stunning Dark Mode UI.
3. The frontend is automatically connected to your backend via the Apollo GraphQL Client.
4. You can use the search bar to run a query. The backend will invoke the `packages/core/` logic to perform Triple-Fusion Search (Vector + Graph + Keyword) and retrieve your answers!

---

### Troubleshooting
- **Database Connection Error**: Make sure Docker is running before you start the backend. 
- **Port Conflicts**: Ensure ports `3000` (Node), `8000` (Python), and `5432` (Postgres) are not being used by other applications.
