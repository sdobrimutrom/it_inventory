# core/serializers.py
from rest_framework import serializers
from .models import Employee, Project, Server, Service

class EmployeeSerializer(serializers.ModelSerializer):
    role_display = serializers.CharField(source='get_role_display', read_only=True) # Для читабельной роли
    class Meta:
        model = Employee
        fields = '__all__' # Включаем все поля, или перечислить нужные

class ProjectSerializer(serializers.ModelSerializer):
    project_manager_name = serializers.CharField(source='project_manager.__str__', read_only=True)
    developers_info = EmployeeSerializer(source='developers', many=True, read_only=True) # Вложенный сериализатор
    class Meta:
        model = Project
        fields = '__all__'

class ServerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Server
        fields = '__all__'

class ServiceSerializer(serializers.ModelSerializer):
    project_name = serializers.CharField(source='project.name', read_only=True)
    server_info = ServerSerializer(source='server', read_only=True) # Вложенный сериализатор
    developers_info = EmployeeSerializer(source='developers', many=True, read_only=True) # Вложенный сериализатор
    class Meta:
        model = Service
        fields = '__all__'