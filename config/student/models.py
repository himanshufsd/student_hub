from django.db import models

class Student(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    course = models.CharField(max_length=100)
    attendance_percentage = models.IntegerField()
    status = models.CharField(max_length=10)

    def __str__(self):
        return self.name