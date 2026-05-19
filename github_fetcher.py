import requests
from database import get_database
from embedder import get_embedding
from datetime import datetime, timezone

def fetch_github_repo(repo_url: str, github_token: str = None):
    # URL parse karo
    parts = repo_url.strip("/").split("/")
    owner = parts[-2]
    repo = parts[-1]
    
    headers = {"Accept": "application/vnd.github.v3+json"}
    if github_token:
        headers["Authorization"] = f"token {github_token}"
    
    print(f"Fetching repo: {owner}/{repo}")
    
    # Repo files list karo
    api_url = f"https://api.github.com/repos/{owner}/{repo}/git/trees/main?recursive=1"
    response = requests.get(api_url, headers=headers)
    
    if response.status_code != 200:
        # Try master branch
        api_url = f"https://api.github.com/repos/{owner}/{repo}/git/trees/master?recursive=1"
        response = requests.get(api_url, headers=headers)
    
    if response.status_code != 200:
        print(f"Error: {response.json()}")
        return {"error": "Repo not found or private"}
    
    tree = response.json().get("tree", [])
    
    # Sirf code files filter karo
    code_extensions = ['.py', '.js', '.ts', '.tsx', '.jsx', '.java', '.cpp', '.go', '.rs']
    code_files = [f for f in tree if any(f["path"].endswith(ext) for ext in code_extensions) and f["type"] == "blob"]
    
    # Max 10 files fetch karo (rate limit ke liye)
    code_files = code_files[:10]
    
    db = get_database()
    collection = db["code_chunks"]
    inserted = 0
    
    for file in code_files:
        try:
            # File content fetch karo
            content_url = f"https://raw.githubusercontent.com/{owner}/{repo}/main/{file['path']}"
            content_resp = requests.get(content_url, headers=headers)
            
            if content_resp.status_code != 200:
                content_url = f"https://raw.githubusercontent.com/{owner}/{repo}/master/{file['path']}"
                content_resp = requests.get(content_url, headers=headers)
            
            if content_resp.status_code != 200:
                continue
                
            code_text = content_resp.text[:1000]  # First 1000 chars
            
            # Extension se language detect karo
            ext = file["path"].split(".")[-1]
            lang_map = {"py": "python", "js": "javascript", "ts": "typescript", "tsx": "typescript", "jsx": "javascript"}
            language = lang_map.get(ext, ext)
            
            # Embedding banao
            print(f"  Processing: {file['path']}")
            embedding = get_embedding(code_text)
            
            document = {
                "repo_id": f"{owner}/{repo}",
                "file_path": file["path"],
                "code_text": code_text,
                "language": language,
                "embedding": embedding,
                "inserted_at": datetime.now(timezone.utc),
                "complexity_score": len(code_text) / 100,
                "source": "github"
            }
            
            collection.insert_one(document)
            inserted += 1
            print(f"  ✓ Inserted: {file['path']}")
            
        except Exception as e:
            print(f"  Error processing {file['path']}: {e}")
            continue
    
    return {
        "repo": f"{owner}/{repo}",
        "files_found": len(code_files),
        "files_inserted": inserted,
        "status": "success"
    }

if __name__ == "__main__":
    result = fetch_github_repo("https://github.com/pallets/flask")
    print(f"\nResult: {result}")