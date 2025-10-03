// frontend/src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import axios from 'axios'; // <-- 1. Импортируем axios

import 'bootstrap/dist/css/bootstrap.min.css';

// --- НАЧАЛО НАСТРОЙКИ AXIOS ДЛЯ CSRF ---

// 2. Устанавливаем, чтобы axios всегда отправлял cookie с запросами
axios.defaults.withCredentials = true;

// 3. Функция для получения значения cookie по имени
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            // Начинается ли эта строка cookie с имени, которое мы хотим?
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

// 4. Получаем CSRF-токен
const csrftoken = getCookie('csrftoken');

// 5. Устанавливаем токен как заголовок по умолчанию для всех "небезопасных" методов
if (csrftoken) {
    axios.defaults.headers.common['X-CSRFToken'] = csrftoken;
}
// Это можно сделать и так, что более специфично для "небезопасных" методов:
// axios.defaults.headers.post['X-CSRFToken'] = csrftoken;
// axios.defaults.headers.put['X-CSRFToken'] = csrftoken;
// axios.defaults.headers.patch['X-CSRFToken'] = csrftoken;
// axios.defaults.headers.delete['X-CSRFToken'] = csrftoken;


// --- КОНЕЦ НАСТРОЙКИ AXIOS ДЛЯ CSRF ---


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
