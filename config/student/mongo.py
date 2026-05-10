from pymongo import MongoClient

# Connect to MongoDB
client = MongoClient("mongodb://localhost:27017/")

# Create / connect database
db = client["studentDB"]

# Create / connect collection
collection = db["students"]