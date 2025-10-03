# core/management/commands/seed_data.py

import random
from django.core.management.base import BaseCommand
from django.db import transaction
from faker import Faker

# Импортируем ваши модели
from core.models import Employee, Server, Project, Service

class Command(BaseCommand):
    help = 'Generates test data for the application'

    @transaction.atomic # Используем транзакцию, чтобы в случае ошибки все изменения откатились
    def handle(self, *args, **kwargs):
        self.stdout.write("Deleting old data...")
        # Очищаем модели в правильном порядке, чтобы не нарушать внешние ключи
        Service.objects.all().delete()
        Project.objects.all().delete()
        Server.objects.all().delete()
        Employee.objects.all().delete()
        self.stdout.write(self.style.SUCCESS("Old data deleted."))

        self.stdout.write("Creating new data...")
        
        # Используем русскую локаль для Faker
        faker = Faker('ru_RU')

        # --- 1. Создание сотрудников ---
        employees_list = []
        employee_roles = [role[0] for role in Employee.ROLES] # Получаем ['DEV', 'QA', ...]
        self.stdout.write("Creating 20 employees...")
        for _ in range(20):
            employee = Employee.objects.create(
                first_name=faker.first_name(),
                last_name=faker.last_name(),
                email=faker.unique.email(),
                telegram_username=faker.unique.user_name(),
                role=random.choice(employee_roles),
                phone_number=faker.phone_number(),
                is_active=random.choice([True, True, True, False]) # 75% активны
            )
            employees_list.append(employee)
        self.stdout.write(self.style.SUCCESS(f"{len(employees_list)} employees created."))

        # --- 2. Создание серверов ---
        servers_list = []
        os_choices = ['Ubuntu 22.04 LTS', 'CentOS 9', 'Debian 11', 'Windows Server 2022']
        self.stdout.write("Creating 10 servers...")
        for i in range(10):
            server = Server.objects.create(
                name=f'{random.choice(["web", "db", "app", "cache"])}-server-{i+1}',
                ip_address=faker.unique.ipv4(),
                description=faker.sentence(nb_words=10),
                os=random.choice(os_choices),
                cpu_cores=random.choice([2, 4, 8, 16]),
                ram_gb=random.choice([4, 8, 16, 32, 64]),
                disk_gb=random.choice([100, 250, 500, 1000]),
                location=faker.city(),
                is_active=random.choice([True, True, False]) # 66% активны
            )
            servers_list.append(server)
        self.stdout.write(self.style.SUCCESS(f"{len(servers_list)} servers created."))

        # --- 3. Создание проектов ---
        projects_list = []
        self.stdout.write("Creating 8 projects...")
        for _ in range(8):
            project = Project.objects.create(
                name=faker.bs().title(), # Генерирует названия типа "Innovate B2C methodologies"
                description=faker.paragraph(nb_sentences=3),
                is_active=random.choice([True, True, True, False]),
                project_manager=random.choice(employees_list)
            )
            # Назначаем разработчиков на проект (M2M связь)
            num_developers = random.randint(2, 6)
            developers = random.sample(employees_list, k=num_developers)
            project.developers.add(*developers)
            projects_list.append(project)
        self.stdout.write(self.style.SUCCESS(f"{len(projects_list)} projects created."))

        # --- 4. Создание сервисов ---
        services_list = []
        self.stdout.write("Creating 15 services...")
        for _ in range(15):
            # Сервис может быть не привязан к серверу
            assigned_server = random.choice([None] + servers_list) 
            assigned_project = random.choice(projects_list)
            
            service = Service.objects.create(
                name=f"{assigned_project.name.split(' ')[0].lower()}-{faker.word()}",
                project=assigned_project,
                server=assigned_server,
                is_critical=random.choice([True, False]),
                has_ci_cd=random.choice([True, False]),
                has_blue_green=random.choice([True, False]),
                repository_url=f"https://github.com/example/{faker.slug()}",
                description=faker.sentence(nb_words=8)
            )
            # Назначаем разработчиков на сервис
            num_developers = random.randint(1, 4)
            developers = random.sample(employees_list, k=num_developers)
            service.developers.add(*developers)
            services_list.append(service)
        self.stdout.write(self.style.SUCCESS(f"{len(services_list)} services created."))
        
        # --- 5. Назначение ответственных на серверы (M2M) ---
        self.stdout.write("Assigning responsible employees to servers...")
        for server in servers_list:
            num_responsible = random.randint(1, 3)
            responsible_employees = random.sample(employees_list, k=num_responsible)
            server.responsible_employees.add(*responsible_employees)
        self.stdout.write(self.style.SUCCESS("Employees assigned to servers."))

        self.stdout.write(self.style.SUCCESS("\nTest data generation complete!"))