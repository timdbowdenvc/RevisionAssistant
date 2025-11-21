import os
import json
from typing import List, Dict, Any
import pypdf
import vertexai
from vertexai.generative_models import GenerativeModel, Part

# Initialize Vertex AI (Placeholder - will need actual project ID and location)
# vertexai.init(project="your-project-id", location="us-central1")

def extract_text_from_pdf(file_path: str) -> str:
    """Extracts text from a PDF file."""
    text = ""
    try:
        reader = pypdf.PdfReader(file_path)
        for page in reader.pages:
            text += page.extract_text() + "\n"
    except Exception as e:
        print(f"Error reading PDF {file_path}: {e}")
        return ""
    return text

def chunk_text(text: str, chunk_size: int = 1000, overlap: int = 100) -> List[str]:
    """Chunks text into smaller segments with overlap."""
    chunks = []
    start = 0
    text_len = len(text)

    while start < text_len:
        end = start + chunk_size
        chunk = text[start:end]
        chunks.append(chunk)
        start += chunk_size - overlap
    
    return chunks

def generate_metadata(chunk_text: str) -> Dict[str, Any]:
    """
    Generates metadata for a text chunk using Gemini.
    Metadata includes: document type, and sample questions.
    """
    model = GenerativeModel("gemini-2.5-flash-exp") # Or gemini-1.5-pro
    
    prompt = f"""
    Analyze the following text chunk from an educational document (UK exam context).
    
    Text Chunk:
    {chunk_text}
    
    Provide the following metadata in JSON format:
    1. "document_type": One of ["Exam Paper", "Mark Scheme", "Resource"]. Infer from context.
    2. "sample_questions": A list of 1-3 sample questions that this specific chunk answers.
    3. "keywords": A list of key topics covered.

    JSON Output:
    """
    
    try:
        response = model.generate_content(prompt)
        # Basic cleaning to extract JSON if the model adds markdown formatting
        content = response.text.strip()
        if content.startswith("```json"):
            content = content[7:-3]
        return json.loads(content)
    except Exception as e:
        print(f"Error generating metadata: {e}")
        return {
            "document_type": "Unknown",
            "sample_questions": [],
            "keywords": []
        }

def process_document(file_path: str) -> List[Dict[str, Any]]:
    """
    Orchestrates the ingestion process: Extract -> Chunk -> Enrich -> (Upload placeholder)
    """
    full_text = extract_text_from_pdf(file_path)
    if not full_text:
        return []

    chunks = chunk_text(full_text)
    processed_chunks = []

    for i, chunk in enumerate(chunks):
        print(f"Processing chunk {i+1}/{len(chunks)}...")
        metadata = generate_metadata(chunk)
        
        chunk_data = {
            "text": chunk,
            "metadata": metadata,
            "source": os.path.basename(file_path)
        }
        processed_chunks.append(chunk_data)
        
        # TODO: Upload to Vertex AI Vector Search / RAG Engine here
    
    return processed_chunks

if __name__ == "__main__":
    # Example usage
    # result = process_document("path/to/example.pdf")
    # print(json.dumps(result, indent=2))
    pass
