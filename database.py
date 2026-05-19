from pymongo import MongoClient
from dotenv import load_dotenv
import os
import certifi

load_dotenv()

def get_database():
    client = MongoClient(
        os.getenv("MONGODB_URI"),
        tlsCAFile=certifi.where()
    )
    return client[os.getenv("DB_NAME")]

def test_connection():
    try:
        db = get_database()
        db.list_collection_names()
        print("MongoDB connected successfully!")
        return True
    except Exception as e:
        print(f"Connection failed: {e}")
        return False

if __name__ == "__main__":
    test_connection()