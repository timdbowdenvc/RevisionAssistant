FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
# Filter requirements for just the mcp server if needed, or just install all for now
# For this specific dockerfile, we'll assume a local requirements or just install the specific ones
RUN pip install --no-cache-dir fastapi uvicorn mcp google-cloud-aiplatform

COPY . .

# Expose the port the app runs on
EXPOSE 8080

# Command to run the application
CMD ["python", "server.py"]
