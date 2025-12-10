from rest_framework import serializers
from .models import Student, CompletedCourse, OngoingCourse

class CompletedCourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompletedCourse
        fields = '__all__'

class OngoingCourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = OngoingCourse
        fields = '__all__'

class StudentSerializer(serializers.ModelSerializer):
    courses_enrolled_in = OngoingCourseSerializer(many=True, read_only=True)
    courses_completed = CompletedCourseSerializer(many=True, read_only=True)

    class Meta:
        model = Student
        fields = '__all__'
