from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse

def home(request):
    return HttpResponse("<h2>Django Backend Running Successfully</h2><p>Use /api/analyze/ for the API.</p>")

urlpatterns = [
    path("", home),
    path("admin/", admin.site.urls),
    path("api/", include("api.urls")),  # Make sure "api" is your app name
]
