from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Student, OngoingCourse, CompletedCourse
from .serializers import StudentSerializer, OngoingCourseSerializer, CompletedCourseSerializer

@api_view(['GET'])
def get_routes(request):
    routes = [
        '/api/students/',
        '/api/ongoing-courses/',
        '/api/student-details/',
        '/api/student-average-grade/',
        '/api/student-ongoing-courses/',
        '/api/student-completed-courses/',
        '/api/student-course-grade/',
    ]
    return Response(routes)

@api_view(['GET'])
def get_students(request):
    students = Student.objects.all()
    serializer = StudentSerializer(students, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def get_ongoing_courses(request):
    courses = OngoingCourse.objects.all()
    serializer = OngoingCourseSerializer(courses, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def student_details(request):
    student_id = request.data.get('student_id')
    if not student_id:
        return Response({'error': 'student_id is required.'}, status=status.HTTP_400_BAD_REQUEST)
    try:
        student = Student.objects.get(id=student_id)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found.'}, status=status.HTTP_404_NOT_FOUND)
    serializer = StudentSerializer(student)
    return Response(serializer.data)

@api_view(['POST'])
def student_average_grade(request):
    student_id = request.data.get('student_id')
    if not student_id:
        return Response({'error': 'student_id is required.'}, status=status.HTTP_400_BAD_REQUEST)
    try:
        student = Student.objects.get(id=student_id)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found.'}, status=status.HTTP_404_NOT_FOUND)
    grades = [course.grade for course in student.courses_completed.all()]
    avg = round(sum(grades) / len(grades), 2) if grades else 0
    return Response({'student': student.name, 'average_grade': avg})

@api_view(['POST'])
def student_ongoing_courses(request):
    student_id = request.data.get('student_id')
    if not student_id:
        return Response({'error': 'student_id is required.'}, status=status.HTTP_400_BAD_REQUEST)
    try:
        student = Student.objects.get(id=student_id)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found.'}, status=status.HTTP_404_NOT_FOUND)
    serializer = OngoingCourseSerializer(student.courses_enrolled_in.all(), many=True)
    return Response({'student': student.name, 'ongoing_courses': serializer.data})

@api_view(['POST'])
def student_completed_courses(request):
    student_id = request.data.get('student_id')
    if not student_id:
        return Response({'error': 'student_id is required.'}, status=status.HTTP_400_BAD_REQUEST)
    try:
        student = Student.objects.get(id=student_id)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found.'}, status=status.HTTP_404_NOT_FOUND)
    serializer = CompletedCourseSerializer(student.courses_completed.all(), many=True)
    return Response({'student': student.name, 'completed_courses': serializer.data})

@api_view(['POST'])
def course_grade(request):
    student_id = request.data.get('student_id')
    course_name = request.data.get('course_name')
    if not student_id or not course_name:
        return Response({'error': 'student_id and course_name are required.'}, status=status.HTTP_400_BAD_REQUEST)
    try:
        student = Student.objects.get(id=student_id)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found.'}, status=status.HTTP_404_NOT_FOUND)
    course = student.courses_completed.filter(name=course_name).first()
    if course:
        return Response({'student': student.name, 'course': course.name, 'grade': course.grade})
    return Response({'error': 'Course not found or not completed by student.'}, status=status.HTTP_404_NOT_FOUND)
