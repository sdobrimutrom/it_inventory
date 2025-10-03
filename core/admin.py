# core/admin.py
from django.contrib import admin
from .models import Employee, Project, Server, Service

# Настройка для модели Employee
@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email', 'telegram_username', 'role', 'is_active', 'hire_date')
    list_filter = ('role', 'is_active', 'hire_date')
    search_fields = ('first_name', 'last_name', 'email', 'phone_number', 'telegram_username')
    date_hierarchy = 'hire_date'
    ordering = ('last_name', 'first_name')
    fieldsets = (
        (None, {
            'fields': ('first_name', 'last_name', 'email', 'telegram_username', 'phone_number', 'role', 'is_active')
        }),
        ('Даты', {
            'fields': ('hire_date',)
        }),
    )


# Настройка для модели Server
@admin.register(Server)
class ServerAdmin(admin.ModelAdmin):
    list_display = ('name', 'ip_address', 'os', 'cpu_cores', 'ram_gb', 'disk_gb', 'is_active')
    list_filter = ('os', 'is_active', 'cpu_cores', 'ram_gb')
    search_fields = ('name', 'ip_address', 'description', 'location')
    fieldsets = (
        (None, {
            'fields': ('name', 'ip_address', 'description', 'is_active')
        }),
        ('Характеристики', {
            'fields': ('os', 'cpu_cores', 'ram_gb', 'disk_gb', 'location')
        }),
        ('Ответственные сотрудники', {
            'fields': ('responsible_employees',)
        }),
    )
    filter_horizontal = ('responsible_employees',) # Для удобного выбора M2M связей

# Inline для сервисов внутри проекта
class ServiceInline(admin.TabularInline):
    model = Service
    extra = 1
    fields = ('name', 'server', 'is_critical', 'has_ci_cd', 'has_blue_green', 'repository_url', 'developers')
    filter_horizontal = ('developers',)

# Настройка для модели Project
@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('name', 'project_manager', 'start_date', 'end_date', 'is_active')
    list_filter = ('is_active', 'start_date', 'project_manager')
    search_fields = ('name', 'description')
    date_hierarchy = 'start_date'
    filter_horizontal = ('developers',)
    fieldsets = (
        (None, {
            'fields': ('name', 'description', 'is_active')
        }),
        ('Даты', {
            'fields': ('start_date', 'end_date')
        }),
        ('Команда', {
            'fields': ('project_manager', 'developers')
        }),
    )
    inlines = [ServiceInline]

# Настройка для модели Service
@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('name', 'project', 'server', 'is_critical', 'has_ci_cd', 'has_blue_green', 'repository_url_display')
    list_filter = ('is_critical', 'has_ci_cd', 'has_blue_green', 'project', 'server')
    search_fields = ('name', 'description', 'repository_url', 'project__name', 'server__name')
    filter_horizontal = ('developers',)
    fieldsets = (
        (None, {
            'fields': ('name', 'description', 'project', 'server')
        }),
        ('Параметры сервиса', {
            'fields': ('is_critical', 'has_ci_cd', 'has_blue_green', 'repository_url')
        }),
        ('Команда', {
            'fields': ('developers',)
        }),
    )

    def repository_url_display(self, obj):
        if obj.repository_url:
            return f'<a href="{obj.repository_url}" target="_blank">{obj.repository_url}</a>'
        return "Нет"
    repository_url_display.allow_tags = True
    repository_url_display.short_description = "Репозиторий"