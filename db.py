from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["studentDB"]
collection = db["students"]

data = {
    "name": "Himanshu",
    "age": 18,
    "course": "BCA"
}

collection.insert_one(data)

print("Data inserted successfully 🚀")