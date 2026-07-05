# 🚀 Ultimate RAG Engine — Build Report

**Date**: July 2026  
**Status**: Production-Ready MVP  
**Repository**: [https://github.com/Adeel56/Full_RAG_Pipeline_APP](https://github.com/Adeel56/Full_RAG_Pipeline_APP)

## 🛠️ Technologies Used (Resume Context)
- **Languages**: TypeScript, Python, SQL, HTML/CSS
- **Frontend**: React, Next.js 15 (App Router), Tailwind CSS, Framer Motion, Apollo Client (GraphQL)
- **Backend**: FastAPI, Python 3.12, Strawberry (GraphQL), SQLAlchemy, AsyncPG
- **Database & Storage**: PostgreSQL, `pgvector` (for high-dimensional vector embeddings)
- **AI & Machine Learning**: OpenRouter API, Ollama (Local LLMs), OpenAI SDK, Sentence Transformers, Reciprocal Rank Fusion (RRF), GraphRAG (Knowledge Graphs)
- **Infrastructure**: Docker, Docker Compose, Git (Monorepo architecture)

## 📌 Executive Summary
The Ultimate RAG (Retrieval-Augmented Generation) Engine is a complete architectural overhaul and feature expansion of the legacy `omnisource` codebase. The project was transformed from a scattered set of scripts into a modern, enterprise-grade Monorepo. 

This engine is capable of running **both offline (via local Ollama models) and online (via OpenRouter API)**, with configuration managed entirely through a secure, database-backed UI. It introduces advanced AI retrieval techniques including Semantic Topic-Shift Chunking, GraphRAG (Knowledge Graph extraction), and Triple-Fusion RRF logic.

---

## 🏗️ Technical Architecture

### 1. Modern Monorepo Structure
- **`apps/backend/`**: A high-performance Python FastAPI server acting as the central nervous system. It exposes a **GraphQL API** (via Strawberry) and uses SQLAlchemy/AsyncPG for database operations.
- **`apps/frontend/`**: A stunning, animated UI built with **Next.js 15 (App Router)**, React, Tailwind CSS, Framer Motion, and Apollo Client.
- **`apps/extension/`**: A browser extension capable of scraping auth-gated websites and injecting the content directly into the GraphQL backend.
- **`packages/core/`**: The shared AI logic library containing the math and algorithms for Chunking, Retrieval, and LLM communication.

### 2. Database & Vector Storage
- **PostgreSQL + `pgvector`**: Completely replaced ChromaDB with PostgreSQL and the `pgvector` extension. This allows us to store both relational data (Users, Workspaces, Settings) and 1536-dimensional vector embeddings in the exact same database.

### 3. Dynamic UI Configuration & Security
- **Per-User Configuration**: Eliminated the need for hardcoded `.env` files. Users configure their LLM Provider (Ollama or OpenRouter), Model Name, and API Keys directly in the Next.js UI (`http://localhost:3000/settings`).
- **Symmetric Encryption**: API Keys are encrypted using the Python `cryptography` library (Fernet) before hitting the database, ensuring zero plaintext exposure of secrets.

---

## 🧠 Core AI Features

### 1. Triple-Fusion Retrieval (RRF)
We implemented a robust retrieval pipeline that fuses three distinct search methodologies using Reciprocal Rank Fusion (RRF):
1. **Semantic Vector Search**: Finding chunks by embedding similarity.
2. **BM25 Keyword Search**: Exact keyword matching.
3. **GraphRAG Entity Search**: Identifying connected nodes in the knowledge graph.

### 2. GraphRAG (Knowledge Graph Extraction)
The system actively prompts the configured LLM to extract Entities (People, Orgs, Concepts) and Relationships in strict JSON format. This structured data represents the semantic web of the uploaded documents.

### 3. Semantic Topic-Shift Chunking
Instead of arbitrarily slicing text every 500 words, the chunker evaluates cosine similarity between sequential sentences. It intelligently slices the document only when a "topic shift" is detected (e.g., dropping below a 0.5 similarity threshold).

### 4. HyDE (Hypothetical Document Embeddings)
Before executing a vector search, the query is passed to the LLM to generate a "fake" factual passage answering the question. This hypothetical passage is embedded and used for the semantic search, drastically improving recall for complex queries.

---

## 🏁 Final Deliverables
- [x] Full Monorepo Migration & Cleanup
- [x] Docker-Compose configuration for PGVector
- [x] Next.js Chat, Workspace, and Settings UI
- [x] Dynamic OpenRouter / Ollama AI Factory Integration
- [x] Browser Extension GraphQL Migration
- [x] Complete Git Repository Initialization & Commit History
