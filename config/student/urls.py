from django.urls import path

from .views import *

urlpatterns = [

    path('add/', add_student),

    path('students/', get_students),

    path('attendance/add/', add_attendance),

    path('attendance/', get_attendance),

    path('delete/<int:id>/', delete_student),
]