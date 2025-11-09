from pymongo import MongoClient
import os

_db_client = None

def get_database():
    global _db_client
    if _db_client is None:
        mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017/')
        _db_client = MongoClient(mongo_url)
    return _db_client[os.environ.get('DB_NAME', 'snr_automations')]
