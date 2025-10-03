# core/api_views.py
from rest_framework import generics, viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Employee, Project, Server, Service
from .serializers import (
    EmployeeSerializer, ProjectSerializer, ServerSerializer, ServiceSerializer,
    SmallEmployeeSerializer # Возможно, SmallEmployeeSerializer не понадобится здесь
)

# Заменяем EmployeeListAPIView и EmployeeDetailAPIView на ViewSet
class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all().order_by('last_name', 'first_name')
    serializer_class = EmployeeSerializer

    @action(detail=True, methods=['get'])
    def managed_projects(self, request, pk=None):
        employee = self.get_object()
        projects = employee.managed_projects.all().order_by('-start_date')
        serializer = ProjectSerializer(projects, many=True, context={'request': request})
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def developed_projects(self, request, pk=None):
        employee = self.get_object()
        projects = employee.developed_projects.all().order_by('-start_date')
        serializer = ProjectSerializer(projects, many=True, context={'request': request})
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def developed_services(self, request, pk=None):
        employee = self.get_object()
        services = employee.developed_services.all().order_by('project__name', 'name')
        serializer = ServiceSerializer(services, many=True, context={'request': request})
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def managed_servers(self, request, pk=None):
        employee = self.get_object()
        servers = employee.managed_servers.all().order_by('name')
        serializer = ServerSerializer(servers, many=True, context={'request': request})
        return Response(serializer.data)


class ProjectListAPIView(generics.ListCreateAPIView):
    queryset = Project.objects.all().prefetch_related('developers').select_related('project_manager').order_by('-start_date')
    serializer_class = ProjectSerializer

class ProjectDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Project.objects.all().prefetch_related('developers').select_related('project_manager') # Для detail также предзагружаем
    serializer_class = ProjectSerializer

class ServerListAPIView(generics.ListCreateAPIView):
    queryset = Server.objects.all().prefetch_related('responsible_employees').order_by('name')
    serializer_class = ServerSerializer

class ServerDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Server.objects.all().prefetch_related('responsible_employees') # Для detail также предзагружаем
    serializer_class = ServerSerializer

class ServiceListAPIView(generics.ListCreateAPIView):
    queryset = Service.objects.all().select_related('project', 'server').prefetch_related('developers').order_by('project__name', 'name')
    serializer_class = ServiceSerializer

class ServiceDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Service.objects.all().select_related('project', 'server').prefetch_related('developers') # Для detail также предзагружаем
    serializer_class = ServiceSerializer