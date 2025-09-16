from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/equipment/', include('equipment.api_urls')), 
    path('', include('equipment.urls')),
]