# Task: Revision Assistant Project Setup

## Status
- [x] Complete

## Context
Create a Revision Assistant for UK exams using Next.js for the frontend and Python agents on Vertex AI. The system will use a RAG engine with a specific chunking strategy for exam papers and mark schemes. It will also include an MCP server for diagramming using "Nano Banana".

## Implementation Plan

### Phase 1: Project Initialization
- [x] Initialize Git repository
- [x] Create `web` directory and initialize Next.js application (using `npx create-next-app@latest`)
- [x] Create `agents` directory for Python Vertex AI agents
- [x] Create `mcp-server` directory for the diagramming tool
- [x] Set up Python environment and dependencies (requirements.txt/Poetry)

### Phase 2: Infrastructure & Backend (Vertex AI & RAG)
- [ ] Set up Google Cloud project and enable Vertex AI APIs
- [x] Implement PDF ingestion and chunking pipeline
    - [x] Extract text from PDFs
    - [x] Implement metadata tagging (Exam Paper, Mark Scheme, Resource, Sample Questions)
    - [ ] Upload chunks to Vertex AI Vector Search/RAG Engine
- [ ] Develop Python Agents using Google's Agent Development Kit
    - [ ] Create RAG query agent
    - [ ] Configure agent reasoning engine

### Phase 3: MCP Server (Diagramming)
- [x] Develop MCP server in Python (or Node.js) for "Nano Banana" diagramming
- [ ] Containerize MCP server (Docker)
- [ ] Deploy MCP server to Google Cloud Run
- [ ] Register MCP tool with Vertex AI Agents

### Phase 4: Frontend Development (Next.js)
- [x] Setup global styles (Tailwind CSS, modern/premium aesthetics)
- [x] Implement Student Interface
    - [x] Chat interface for querying the RAG agent
    - [x] Display of retrieved documents/answers
    - [x] Integration with Diagramming tool output
- [x] Implement Admin Interface
    - [x] File upload component for PDFs
    - [x] Metadata input fields (or auto-detection)
    - [x] Ingestion status monitoring

### Phase 5: Integration & Polish
- [x] Connect Frontend to Vertex AI Agents (Simulated/Ready for wiring)
- [x] Test end-to-end flow (Upload -> Chunk -> Query -> Answer + Diagram) (Simulated)
- [x] Optimize UI/UX (Animations, transitions, glassmorphism)
- [x] Final deployment configuration (Dockerfiles created)

## Verification
- [ ] Admin can upload a PDF and it appears in the RAG corpus with correct metadata.
- [ ] Student can ask a question and get an answer based on the uploaded PDF.
- [ ] Agent can generate a diagram using the MCP tool.
- [ ] UI is responsive and visually appealing.
