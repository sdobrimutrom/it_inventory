# core/api_views.py
from rest_framework import generics
from .models import Employee, Project, Server, Service
from .serializers import EmployeeSerializer, ProjectSerializer, ServerSerializer, ServiceSerializer

class EmployeeListAPIView(generics.ListCreateAPIView):
    queryset = Employee.objects.all().order_by('last_name', 'first_name')
    serializer_class = EmployeeSerializer

class EmployeeDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer

class ProjectListAPIView(generics.ListCreateAPIView):
    queryset = Project.objects.all().prefetch_related('developers').select_related('project_manager').order_by('-start_date')
    serializer_class = ProjectSerializer

class ProjectDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer

class ServerListAPIView(generics.ListCreateAPIView):
    queryset = Server.objects.all().order_by('name')
    serializer_class = ServerSerializer

class ServerDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Server.objects.all()
    serializer_class = ServerSerializer

class ServiceListAPIView(generics.ListCreateAPIView):
    queryset = Service.objects.all().select_related('project', 'server').prefetch_related('developers').order_by('project__name', 'name')
    serializer_class = ServiceSerializer

class ServiceDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer