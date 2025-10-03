# core/urls.py
from django.urls import path, re_path, include
from rest_framework.routers import DefaultRouter
from . import views
from . import api_views

app_name = 'core'

router = DefaultRouter()
# Регистрируем EmployeeViewSet
router.register(r'employees', api_views.EmployeeViewSet, basename='employee')

urlpatterns = [
    # API-конечные точки для Projects, Servers, Services
    # Эти View не были заменены на ViewSets, поэтому они остаются как generics.
    path('api/projects/', api_views.ProjectListAPIView.as_view(), name='project-list-api'),
    path('api/projects/<int:pk>/', api_views.ProjectDetailAPIView.as_view(), name='project-detail-api'),
    path('api/servers/', api_views.ServerListAPIView.as_view(), name='server-list-api'),
    path('api/servers/<int:pk>/', api_views.ServerDetailAPIView.as_view(), name='server-detail-api'),
    path('api/services/', api_views.ServiceListAPIView.as_view(), name='service-list-api'),
    path('api/services/<int:pk>/', api_views.ServiceDetailAPIView.as_view(), name='service-detail-api'),

    # API-конечные точки для Employee (используем роутер для ViewSet)
    # Этот include добавит все URL для /api/employees/, /api/employees/{id}/,
    # а также /api/employees/{id}/managed_projects/, developed_projects/ и т.д.
    path('api/', include(router.urls)),

    # Маршрут для React-приложения
    re_path(r'^(?!api/).*$', views.react_app_view, name='react_app'),
]