from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.http import HttpResponseForbidden
from .models import Book, Review
from .forms import BookForm, ReviewForm
import requests
import qrcode
from io import BytesIO
import base64

def index(request):
    books = Book.objects.all()
    reviews = Review.objects.all()
    return render(request, 'home.html', {'books': books, 'reviews': reviews})

@login_required
def add_book(request):
    if request.method == "POST":
        form = BookForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('add_book')
    else:
        form = BookForm()
    return render(request, 'add_book.html', {'form': form})

def get_xkcd(request):
    comic_data = None
    error = None
    if request.method == "POST":
        comic_id = request.POST.get('comic_id')
        url = f"https://xkcd.com/{comic_id}/info.0.json" if comic_id else "https://xkcd.com/info.0.json"
        try:
            response = requests.get(url)
            response.raise_for_status()
            comic_data = response.json()
        except requests.exceptions.RequestException as e:
            error = f"Could not retrieve XKCD comic: {e}"
    return render(request, 'xkcd.html', {'comic': comic_data, 'error': error})

def get_dog(request):
    dog_data = None
    error = None
    if request.method == "POST":
        breed = request.POST.get('breed', '').lower().strip()
        sub_breed = request.POST.get('sub_breed', '').lower().strip()
        try:
            if breed and sub_breed:
                url = f"https://dog.ceo/api/breed/{breed}/{sub_breed}/images"
            else:
                url = "https://dog.ceo/api/breeds/image/random"
            response = requests.get(url)
            response.raise_for_status()
            dog_data = response.json()

            if isinstance(dog_data['message'], list):
                dog_data['message'] = dog_data['message'][:5]

        except requests.exceptions.RequestException as e:
            error = f"Error fetching dog image(s): {e}"
    return render(request, 'dog.html', {'dog_data': dog_data, 'error': error})

def generate_qr_code(request):
    qr_url = None
    error = None
    if request.method == "POST":
        text = request.POST.get('text', '').strip()
        width = request.POST.get('width', '300')
        height = request.POST.get('height', '300')

        if text:
            qr_url = f"https://image-charts.com/chart?cht=qr&chs={width}x{height}&chl={text}"
        else:
            error = "Please enter text to generate the QR code."

    return render(request, 'qr.html', {'qr_url': qr_url, 'error': error})

def book_detail(request, book_id):
    book = get_object_or_404(Book, pk=book_id)
    reviews = book.review_set.all()
    return render(request, 'book_detail.html', {'book': book, 'reviews': reviews})

@login_required
def add_review(request, book_id):
    book = get_object_or_404(Book, pk=book_id)
    if request.method == 'POST':
        form = ReviewForm(request.POST)
        if form.is_valid():
            review = form.save(commit=False)
            review.book = book
            review.user = request.user
            review.save()
            return redirect('book_detail', book_id=book.id)
    else:
        form = ReviewForm()
    return render(request, 'add_review.html', {'form': form, 'book': book})

def review_detail(request, review_id):
    review = get_object_or_404(Review, pk=review_id)
    return render(request, 'review_detail.html', {'review': review})

@login_required
def edit_review(request, review_id):
    review = get_object_or_404(Review, pk=review_id)
    if review.user != request.user:
        return HttpResponseForbidden()
    if request.method == 'POST':
        form = ReviewForm(request.POST, instance=review)
        if form.is_valid():
            form.save()
            return redirect('review_detail', review_id=review.id)
    else:
        form = ReviewForm(instance=review)
    return render(request, 'edit_review.html', {'form': form, 'review': review})

@login_required
def delete_review(request, review_id):
    review = get_object_or_404(Review, pk=review_id)
    if review.user != request.user:
        return HttpResponseForbidden()
    if request.method == 'POST':
        book_id = review.book.id
        review.delete()
        return redirect('book_detail', book_id=book_id)
    return render(request, 'delete_review.html', {'review': review})
