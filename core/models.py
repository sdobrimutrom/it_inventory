# core/models.py
from django.db import models
from django.core.validators import URLValidator, MinValueValidator
from django.utils import timezone

class Employee(models.Model):
    """
    Модель для представления сотрудников IT-отдела.
    """
    ROLES = [
        ('DEV', 'Разработчик'),
        ('QA', 'Тестировщик'),
        ('DEVOPS', 'DevOps Инженер'),
        ('PM', 'Менеджер Проекта'),
        ('ADMIN', 'Системный Администратор'),
        ('OTHER', 'Другое'),
    ]

    first_name = models.CharField(max_length=100, verbose_name="Имя")
    last_name = models.CharField(max_length=100, verbose_name="Фамилия")
    email = models.EmailField(unique=True, verbose_name="Email")
    role = models.CharField(max_length=10, choices=ROLES, default='DEV', verbose_name="Роль")
    phone_number = models.CharField(max_length=20, blank=True, null=True, verbose_name="Номер телефона")
    hire_date = models.DateField(auto_now_add=True, verbose_name="Дата найма")
    is_active = models.BooleanField(default=True, verbose_name="Активный сотрудник")

    class Meta:
        verbose_name = "Сотрудник"
        verbose_name_plural = "Сотрудники"
        ordering = ['last_name', 'first_name']

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.get_role_display()})"

class Project(models.Model):
    """
    Модель для представления IT-проектов.
    """
    name = models.CharField(max_length=200, unique=True, verbose_name="Название проекта")
    description = models.TextField(blank=True, verbose_name="Описание")
    start_date = models.DateField(default=timezone.now, verbose_name="Дата начала")
    end_date = models.DateField(blank=True, null=True, verbose_name="Дата окончания")
    is_active = models.BooleanField(default=True, verbose_name="Активный проект")
    project_manager = models.ForeignKey(
        Employee,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='managed_projects',
        verbose_name="Менеджер проекта"
    )
    # Можно добавить M2M для всех участников проекта, если нужно
    developers = models.ManyToManyField(
        Employee,
        blank=True,
        related_name='developed_projects',
        verbose_name="Разработчики проекта"
    )

    class Meta:
        verbose_name = "Проект"
        verbose_name_plural = "Проекты"
        ordering = ['-start_date', 'name']

    def __str__(self):
        return self.name

class Server(models.Model):
    """
    Модель для представления физических или виртуальных серверов.
    """
    name = models.CharField(max_length=100, unique=True, verbose_name="Имя сервера")
    ip_address = models.GenericIPAddressField(unique=True, verbose_name="IP-адрес")
    description = models.TextField(blank=True, verbose_name="Описание/Назначение")
    os = models.CharField(max_length=100, blank=True, verbose_name="Операционная система")
    cpu_cores = models.IntegerField(default=1, validators=[MinValueValidator(1)], verbose_name="Ядер CPU")
    ram_gb = models.IntegerField(default=1, validators=[MinValueValidator(1)], verbose_name="RAM (GB)")
    disk_gb = models.IntegerField(default=100, validators=[MinValueValidator(1)], verbose_name="Диск (GB)")
    location = models.CharField(max_length=200, blank=True, verbose_name="Расположение (ЦОД/стойка)")
    is_active = models.BooleanField(default=True, verbose_name="Активен")

    class Meta:
        verbose_name = "Сервер"
        verbose_name_plural = "Серверы"
        ordering = ['name']

    def __str__(self):
        return f"{self.name} ({self.ip_address})"

class Service(models.Model):
    """
    Модель для представления IT-сервисов, связанных с проектами и серверами.
    """
    name = models.CharField(max_length=200, unique=True, verbose_name="Название сервиса")
    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name='services',
        verbose_name="Проект"
    )
    server = models.ForeignKey(
        Server,
        on_delete=models.SET_NULL, # Сервис может остаться, если сервер удален
        null=True,
        blank=True,
        related_name='services',
        verbose_name="Сервер"
    )
    is_critical = models.BooleanField(default=False, verbose_name="Критичный сервис")
    has_ci_cd = models.BooleanField(default=False, verbose_name="Есть CI/CD")
    has_blue_green = models.BooleanField(default=False, verbose_name="Есть Blue/Green Deployment")
    repository_url = models.URLField(
        max_length=500,
        blank=True,
        null=True,
        validators=[URLValidator()],
        verbose_name="Ссылка на репозиторий"
    )
    developers = models.ManyToManyField(
        Employee,
        blank=True,
        related_name='developed_services',
        verbose_name="Разработчики сервиса"
    )
    description = models.TextField(blank=True, verbose_name="Описание сервиса")
    # Дополнительное поле для роли разработчика в сервисе, если нужно:
    # service_developers = models.ManyToManyField(
    #    Employee,
    #    through='ServiceDeveloper',
    #    through_fields=('service', 'developer'),
    #    verbose_name="Разработчики сервиса с ролями"
    # )


    class Meta:
        verbose_name = "Сервис"
        verbose_name_plural = "Сервисы"
        ordering = ['project__name', 'name']

    def __str__(self):
        return f"{self.name} ({self.project.name})"

# Если нужна детальная роль разработчика в сервисе (через промежуточную модель)
# class ServiceDeveloper(models.Model):
#     service = models.ForeignKey(Service, on_delete=models.CASCADE)
#     developer = models.ForeignKey(Employee, on_delete=models.CASCADE)
#     role_in_service = models.CharField(max_length=100, blank=True, verbose_name="Роль в сервисе")
#
#     class Meta:
#         unique_together = ('service', 'developer')
#         verbose_name = "Разработчик сервиса"
#         verbose_name_plural = "Разработчики сервиса"
#
#     def __str__(self):
#         return f"{self.developer.first_name} {self.developer.last_name} - {self.service.name} ({self.role_in_service})"