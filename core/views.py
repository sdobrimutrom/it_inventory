# core/views.py
from django.shortcuts import render

def react_app_view(request):
    """
    Отдает основной HTML-файл React-приложения.
    """
    return render(request, 'index.html') # 'index.html' теперь находится в frontend/build

