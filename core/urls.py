# core/urls.py
from django.urls import path, re_path, include
from rest_framework.routers import DefaultRouter
from . import views
from . import api_views

app_name = 'core'

router = DefaultRouter()
router.register(r'employees', api_views.EmployeeViewSet, basename='employee')

urlpatterns = [
    path('api/projects/', api_views.ProjectListAPIView.as_view(), name='project-list-api'),
    path('api/projects/<int:pk>/', api_views.ProjectDetailAPIView.as_view(), name='project-detail-api'),
    path('api/servers/', api_views.ServerListAPIView.as_view(), name='server-list-api'),
    path('api/servers/<int:pk>/', api_views.ServerDetailAPIView.as_view(), name='server-detail-api'),
    path('api/services/', api_views.ServiceListAPIView.as_view(), name='service-list-api'),
    path('api/services/<int:pk>/', api_views.ServiceDetailAPIView.as_view(), name='service-detail-api'),
    path('api/', include(router.urls)),

    # Маршрут для React-приложения
    re_path(r'^(?!api/).*$', views.react_app_view, name='react_app'),
]