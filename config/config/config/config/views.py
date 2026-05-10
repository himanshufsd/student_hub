from django.http import JsonResponse
from pymongo import MongoClient
import json

client = MongoClient("mongodb://localhost:27017/")
db = client["studentDB"]
collection = db["students"]

def add_student(request):   # ✅ FIX HERE
    if request.method == "POST":
        data = json.loads(request.body)
        student = {

            "name": data.get("name"),
            "email": data.get("email"),
            "course": data.get("course"),
            "grade": int(data.get("grade")),
            "status": data.get("status")
        }
