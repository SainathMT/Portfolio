from django.shortcuts import render, redirect
from .models import Contact, Resume
from django.core.mail import send_mail

def home(request):
    if request.method == "POST":
        name = request.POST.get("name")
        email = request.POST.get("email")
        message = request.POST.get("message")

        Contact.objects.create(
            name=name,
            email=email,
            message=message
        )

    return render(request, "app1/index.html")