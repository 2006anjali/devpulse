from database import get_database
from embedder import get_embedding
from datetime import datetime, timezone

def insert_code_chunk(file_path, code_text, language="python"):
    db = get_database()
    collection = db["code_chunks"]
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
    print(f"Inserted: {file_path} — ID: {result.inserted_id}")

if __name__ == "__main__":
    chunks = [
        ("src/auth/login.py", "def login(user, pwd):\n    if user == 'admin': return True\n    raise AuthError('Invalid')", "python"),
        ("src/db/query.py", "def get_user(id):\n    return db.users.find_one({'_id': id})", "python"),
        ("src/api/payments.py", "def process_payment(amount, card):\n    return stripe.charge(amount, card)", "python"),
        ("src/utils/validator.py", "def validate_email(email):\n    return re.match(r'[^@]+@[^@]+', email)", "python"),
        ("src/middleware/auth.py", "def require_auth(f):\n    if not session.get('user'): redirect('/login')", "python"),
    ]
    for file_path, code, lang in chunks:
        insert_code_chunk(file_path, code, lang)
    print("All chunks inserted!")