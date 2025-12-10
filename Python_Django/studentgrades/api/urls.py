from django.urls import path
from . import views

urlpatterns = [
    path('routes/', views.get_routes),
    path('students/', views.get_students),
    path('ongoing-courses/', views.get_ongoing_courses),
    path('student-details/', views.student_details),
    path('student-average-grade/', views.student_average_grade),
    path('student-ongoing-courses/', views.student_ongoing_courses),
    path('student-completed-courses/', views.student_completed_courses),
    path('student-course-grade/', views.course_grade),
]
