# core/urls.py
from django.urls import path, re_path # re_path для catch-all маршрута
from . import views # Для react_app_view
from . import api_views # Для API-представлений

app_name = 'core'

urlpatterns = [
    # API-конечные точки
    path('api/employees/', api_views.EmployeeListAPIView.as_view(), name='employee-list-api'),
    path('api/employees/<int:pk>/', api_views.EmployeeDetailAPIView.as_view(), name='employee-detail-api'),
    path('api/projects/', api_views.ProjectListAPIView.as_view(), name='project-list-api'),
    path('api/projects/<int:pk>/', api_views.ProjectDetailAPIView.as_view(), name='project-detail-api'),
    path('api/servers/', api_views.ServerListAPIView.as_view(), name='server-list-api'),
    path('api/servers/<int:pk>/', api_views.ServerDetailAPIView.as_view(), name='server-detail-api'),
    path('api/services/', api_views.ServiceListAPIView.as_view(), name='service-list-api'),
    path('api/services/<int:pk>/', api_views.ServiceDetailAPIView.as_view(), name='service-detail-api'),

    # Маршрут для React-приложения (все остальные URL обрабатываются React-роутером)
    re_path(r'^(?!api/).*$', views.react_app_view, name='react_app'),
    # Это catch-all маршрут, который будет отдавать index.html
    # (?!api/) исключает пути, начинающиеся с /api/, чтобы они не перехватывались React-ом
]