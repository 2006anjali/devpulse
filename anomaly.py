from sklearn.ensemble import IsolationForest
from database import get_database
import numpy as np

def detect_anomalies():
    db = get_database()
    all_chunks = list(db["code_chunks"].find({}, {"embedding": 1, "file_path": 1, "_id": 0}))
    
    chunks = [c for c in all_chunks if "embedding" in c]
    
    if len(chunks) < 3:
        print(f"Not enough data: {len(chunks)} chunks")
        return []
    
    embeddings = np.array([c["embedding"] for c in chunks])
    
    clf = IsolationForest(contamination=0.3, random_state=42)
    scores = clf.fit_predict(embeddings)
    raw_scores = clf.score_samples(embeddings)
    
    anomalies = []
    for i, (chunk, score) in enumerate(zip(chunks, scores)):
        if score == -1:
            anomaly_score = abs(int(raw_scores[i] * 100))
            anomalies.append({
                "file_path": chunk["file_path"],
                "anomaly_score": anomaly_score,
                "severity": "high" if raw_scores[i] < -0.5 else "medium"
            })
    
    return anomalies

if __name__ == "__main__":
    results = detect_anomalies()
    print(f"Found {len(results)} anomalies:")
    for a in results:
        print(f"  {a['severity'].upper()}: {a['file_path']} (score: {a['anomaly_score']})")