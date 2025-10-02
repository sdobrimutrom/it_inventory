# IT Инвентаризация

Система для учета сотрудников, проектов, серверов и сервисов в IT-отделе. Бэкенд реализован на Django с Django REST Framework, фронтенд — на React.

## Обзор Проекта

Этот проект предназначен для управления ресурсами IT-отдела. Он позволяет:
*   Вести учет сотрудников с их ролями.
*   Регистрировать IT-проекты, назначать менеджеров и разработчиков.
*   Отслеживать физические и виртуальные серверы с их характеристиками.
*   Описывать IT-сервисы, связывать их с проектами и серверами, указывать критичность, наличие CI/CD и Blue/Green Deployment, а также закреплять за ними разработчиков.

## Стек Технологий

*   **Бэкенд:** Python, Django, Django REST Framework
*   **База данных:** SQLite (по умолчанию, легко переключается на PostgreSQL/MySQL)
*   **Фронтенд:** JavaScript, React, React Router, Axios
*   **Развертывание:** (Будет добавлено позже, если потребуется)

## Предварительные Требования

Перед установкой убедитесь, что у вас установлены:

*   [Python 3.9+](https://www.python.org/downloads/)
*   [Node.js (включает npm)](https://nodejs.org/en/download/) - для фронтенда
*   [Git](https://git-scm.com/downloads)

## Установка и Запуск

Следуйте этим шагам для настройки и запуска проекта на вашей локальной машине.

### 1. Клонирование репозитория

```bash
git clone https://github.com/sdobrimutrom/it_inventory.git
cd it_inventory
```

### 2. Настройка backend

```bash
python -m venv venv
# Для Windows:
# .\venv\Scripts\activate
# Для macOS/Linux:
# source venv/bin/activate
```
```bash
pip install -r requirements.txt
```

```bash
python manage.py makemigrations core
python manage.py migrate
```

```bash
python manage.py createsuperuser
```

```bash
python manage.py runserver
```


### 3. Настройка Frontend

```bash
cd frontend
npm install
npm run build
```

### 4. API Эндпоинты
Основные API-эндпоинты, предоставляемые Django-бэкендом:
/api/employees/ - GET (список), POST (создание)
/api/employees/<id>/ - GET (деталь), PUT/PATCH (обновление), DELETE (удаление)
/api/projects/ - GET (список), POST (создание)
/api/projects/<id>/ - GET (деталь), PUT/PATCH (обновление), DELETE (удаление)
/api/servers/ - GET (список), POST (создание)
/api/servers/<id>/ - GET (деталь), PUT/PATCH (обновление), DELETE (удаление)
/api/services/ - GET (список), POST (создание)
/api/services/<id>/ - GET (деталь), PUT/PATCH (обновление), DELETE (удаление)