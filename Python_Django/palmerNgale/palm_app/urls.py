from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='home'),
    path('add/', views.add_book, name='add_book'),
    path('get_xkcd/', views.get_xkcd, name='get_xkcd'),
    path('get_dog/', views.get_dog, name='get_dog'),
    path('generate_qr_code/', views.generate_qr_code, name='generate_qr_code'),
    path('book/<int:book_id>/', views.book_detail, name='book_detail'),
    path('book/<int:book_id>/add_review/', views.add_review, name='add_review'),
    path('review/<int:review_id>/', views.review_detail, name='review_detail'),
    path('review/<int:review_id>/edit/', views.edit_review, name='edit_review'),
    path('review/<int:review_id>/delete/', views.delete_review, name='delete_review'),
]