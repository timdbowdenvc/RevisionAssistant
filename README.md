# Revision Assistant

An AI-powered study companion for UK exams, built with Next.js, Vertex AI Agents, and Google Cloud.

## Architecture

- **Frontend**: Next.js (React) with Tailwind CSS.
- **Backend**: Python Agents on Vertex AI.
- **RAG Engine**: Vertex AI Vector Search with custom PDF chunking and metadata tagging.
- **Tools**: MCP Server (Cloud Run) for "Nano Banana" (Gemini 2.5 Flash) diagram generation.

## Project Structure

- `/web`: Next.js frontend application.
- `/agents`: Python scripts for RAG ingestion and agent definitions.
- `/mcp-server`: Python MCP server for the diagramming tool.
- `/ai_docs`: Project documentation and task lists.

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.11+
- Google Cloud Project with Vertex AI enabled.

### Configuration

1.  **Google Cloud Project**:
    - Copy `.env.example` to `.env`:
      ```bash
      cp .env.example .env
      ```
    - Edit `.env` and set `GOOGLE_CLOUD_PROJECT` to your actual project ID.

2.  **Credentials**:
    - Create a Service Account in your Google Cloud Console with **Vertex AI User** and **Storage Object Admin** roles.
    - Download the JSON key file.
    - Rename it to `credentials.json` and place it in the root of this project (`/Users/timbo/Dev/RevisionAssistant/credentials.json`).
    - *Note: Ensure `credentials.json` is in your `.gitignore` to avoid committing secrets.*

### Local Development

1.  **Install Dependencies**:
    ```bash
    # Frontend
    cd web
    npm install

    # Backend / Agents
    cd ..
    pip install -r requirements.txt
    ```

2.  **Run Frontend**:
    ```bash
    cd web
    npm run dev
    ```

3.  **Run MCP Server**:
    ```bash
    cd mcp-server
    python server.py
    ```

4.  **Ingest Documents**:
    ```bash
    python agents/ingestion.py
    ```

## Deployment

- **Frontend**: Deploy to Vercel or Cloud Run.
- **MCP Server**: Deploy to Cloud Run.
    ```bash
    gcloud run deploy mcp-server --source ./mcp-server
    ```
