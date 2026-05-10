from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import Student
from .mongo import collection

import json


# =========================
# ADD STUDENT (SQL)
# =========================
@api_view(['POST'])
def add_student(request):

    data = request.data

    student = Student.objects.create(

        name=data.get('name'),

        course=data.get('course'),

        email=data.get('email'),

        attendance_percentage=data.get('attendance'),

        status=data.get('status')
    )

    return Response({

        "message": "Student Added Successfully"

    })


# =========================
# GET STUDENTS
# =========================
@api_view(['GET'])
def get_students(request):

    students = list(Student.objects.values())

    return Response(students)


# =========================
# DELETE STUDENT
# =========================
@api_view(['DELETE'])
def delete_student(request, id):

    Student.objects.filter(id=id).delete()

    return Response({

        "message": "Student Deleted"

    })


# =========================
# ADD ATTENDANCE (MongoDB)
# =========================
@csrf_exempt
@api_view(['POST'])
def add_attendance(request):

    try:

        data = request.data

        mongo_data = {

            "name": data.get("name"),

            "email": data.get("email"),

            "course": data.get("course"),

            "attendance": data.get("attendance"),

            "status": data.get("status")
        }

        collection.insert_one(mongo_data)

        return Response({

            "message": "Saved to MongoDB"

        })

    except Exception as e:

        return Response({

            "error": str(e)

        }, status=500)


# =========================
# GET ATTENDANCE
# =========================
@api_view(['GET'])
def get_attendance(request):

    data = list(

        collection.find({}, {"_id": 0})

    )

    return Response(data)