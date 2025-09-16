from rest_framework import routers
from django.urls import path, include
from .views import EquipmentViewSet

router = routers.DefaultRouter()
router.register(r'', EquipmentViewSet, basename='equipment')

urlpatterns = [
    path('', include(router.urls)),
]