# core/serializers.py
from rest_framework import serializers
from .models import Employee, Project, Server, Service

# Вспомогательный сериализатор для краткой информации о сотруднике
class SmallEmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = ['id', 'first_name', 'last_name', 'email', 'role', 'telegram_username'] # Включаем telegram_username

class ServerSerializer(serializers.ModelSerializer):
    responsible_employees_info = SmallEmployeeSerializer(source='responsible_employees', many=True, read_only=True)
    class Meta:
        model = Server
        fields = '__all__' # Убедитесь, что responsible_employees здесь

class ProjectSerializer(serializers.ModelSerializer):
    project_manager_info = SmallEmployeeSerializer(source='project_manager', read_only=True)
    developers_info = SmallEmployeeSerializer(source='developers', many=True, read_only=True)
    class Meta:
        model = Project
        fields = '__all__'

class ServiceSerializer(serializers.ModelSerializer):
    project_name = serializers.CharField(source='project.name', read_only=True)
    server_info = ServerSerializer(source='server', read_only=True)
    developers_info = SmallEmployeeSerializer(source='developers', many=True, read_only=True)
    class Meta:
        model = Service
        fields = '__all__'

# Основной сериализатор для сотрудника с дополнительными полями для связанных сущностей
class EmployeeSerializer(serializers.ModelSerializer):
    role_display = serializers.CharField(source='get_role_display', read_only=True)

    # Добавляем для быстрого доступа к связанным объектам (только read-only)
    # Эти поля будут использоваться для получения списков из EmployeeDetail
    # Для получения полной информации о связанных объектах будем использовать @action в ViewSet
    managed_projects_count = serializers.SerializerMethodField()
    developed_projects_count = serializers.SerializerMethodField()
    developed_services_count = serializers.SerializerMethodField()
    managed_servers_count = serializers.SerializerMethodField()

    class Meta:
        model = Employee
        fields = '__all__' # Включает telegram_username

    def get_managed_projects_count(self, obj):
        return obj.managed_projects.count()

    def get_developed_projects_count(self, obj):
        return obj.developed_projects.count()

    def get_developed_services_count(self, obj):
        return obj.developed_services.count()

    def get_managed_servers_count(self, obj):
        return obj.managed_servers.count()