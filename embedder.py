from google import genai
from database import get_database
from dotenv import load_dotenv
import os
from datetime import datetime, timezone

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def get_embedding(text):
    result = client.models.embed_content(
        model="models/gemini-embedding-001",
        contents=text
    )
    return result.embeddings[0].values

def insert_with_embedding(file_path, code_text, language="python"):
    db = get_database()
    collection = db["code_chunks"]
    print(f"Embedding ban rahi hai: {file_path}")
    embedding = get_embedding(code_text)
    document = {
        "repo_id": "demo/devpulse",
        "file_path": file_path,
        "code_text": code_text,
        "language": language,
        "embedding": embedding,
        "inserted_at": datetime.now(timezone.utc),
        "complexity_score": 5.0
    }
    result = collection.insert_one(document)
    print(f"Inserted! ID: {result.inserted_id}")
    print(f"Embedding size: {len(embedding)} dimensions")
    return result.inserted_id

if __name__ == "__main__":
    insert_with_embedding(
        "src/auth/login.py",
        "def login(user, pwd): return user == 'admin'",
        "python"
    )