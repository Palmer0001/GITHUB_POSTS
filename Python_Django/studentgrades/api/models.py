from django.db import models

class Course(models.Model):
    name = models.CharField(max_length=100)
    department = models.CharField(max_length=50)
    description = models.TextField()

    def __str__(self):
        return self.name

class CompletedCourse(Course):
    grade = models.FloatField()

class OngoingCourse(Course):
    remaining_seats = models.PositiveIntegerField()

class Student(models.Model):
    name = models.CharField(max_length=100)
    department = models.CharField(max_length=50)
    semester = models.CharField(max_length=10)
    courses_enrolled_in = models.ManyToManyField(OngoingCourse, blank=True)
    courses_completed = models.ManyToManyField(CompletedCourse, blank=True)

    def __str__(self):
        return self.name
