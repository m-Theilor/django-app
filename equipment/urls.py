from django.urls import path
from . import views

app_name = 'equipment'

urlpatterns = [
    path('', views.equipment_list, name='equipment_list'),
    path('equipment/new/', views.equipment_create, name='add_equipment'),           
    path('equipment/<int:pk>/', views.equipment_detail, name='equipment_detail'),
    path('equipment/<int:pk>/edit/', views.equipment_edit, name='edit_equipment'),  
    path('equipment/<int:pk>/delete/', views.equipment_delete, name='delete_equipment'),
]