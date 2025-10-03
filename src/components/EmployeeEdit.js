// frontend/src/components/EmployeeEdit.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const EmployeeEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // Состояние для хранения данных формы
    const [employeeData, setEmployeeData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        telegram_username: '',
        role: 'DEV', // Значение по умолчанию
        phone_number: '',
        is_active: true,
    });
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 1. Загрузка текущих данных сотрудника для предзаполнения формы
    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await axios.get(`/api/employees/${id}/`);
                // Убедимся, что null значения заменяются на пустые строки для контролируемых инпутов
                const data = response.data;
                for (const key in data) {
                    if (data[key] === null) {
                        data[key] = '';
                    }
                }
                setEmployeeData(data);
            } catch (err) {
                console.error("Ошибка при загрузке данных сотрудника:", err);
                setError("Не удалось загрузить данные для редактирования.");
            } finally {
                setLoading(false);
            }
        };
        fetchEmployee();
    }, [id]);

    // 2. Обработчик изменений в полях формы
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setEmployeeData(prevData => ({
            ...prevData,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    // 3. Обработчик отправки формы
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null); // Сбрасываем предыдущие ошибки
        try {
            await axios.put(`/api/employees/${id}/`, employeeData);
            // После успешного сохранения перенаправляем на страницу деталей
            navigate(`/employees/${id}`);
        } catch (err) {
            console.error("Ошибка при сохранении данных сотрудника:", err.response.data);
            // Формируем сообщение об ошибке из ответа API, если возможно
            const errorData = err.response?.data;
            let errorMessage = "Произошла ошибка при сохранении.";
            if (errorData) {
                errorMessage = Object.entries(errorData).map(([key, value]) => `${key}: ${value}`).join(' ');
            }
            setError(errorMessage);
        }
    };

    if (loading) return <div className="text-center mt-5">Загрузка формы...</div>;
    if (error && !employeeData.first_name) return <div className="alert alert-danger mt-5">{error}</div>; // Показываем ошибку загрузки

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Редактировать сотрудника</h2>
            {/* Показываем ошибку сохранения над формой */}
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="first_name" className="form-label">Имя</label>
                    <input type="text" className="form-control" id="first_name" name="first_name" value={employeeData.first_name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="last_name" className="form-label">Фамилия</label>
                    <input type="text" className="form-control" id="last_name" name="last_name" value={employeeData.last_name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" name="email" value={employeeData.email} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="telegram_username" className="form-label">Telegram Username</label>
                    <input type="text" className="form-control" id="telegram_username" name="telegram_username" value={employeeData.telegram_username} onChange={handleChange} />
                </div>
                <div className="mb-3">
                    <label htmlFor="phone_number" className="form-label">Номер телефона</label>
                    <input type="tel" className="form-control" id="phone_number" name="phone_number" value={employeeData.phone_number} onChange={handleChange} />
                </div>
                <div className="mb-3">
                    <label htmlFor="role" className="form-label">Роль</label>
                    <select className="form-select" id="role" name="role" value={employeeData.role} onChange={handleChange}>
                        <option value="DEV">Разработчик</option>
                        <option value="DEVOPS">DevOps Инженер</option>
                        <option value="PM">Менеджер Проекта</option>
                        <option value="ADMIN">Системный Администратор</option>
                        <option value="OTHER">Другое</option>
                        <option value="Backend">Backend</option>
                        <option value="Frontend">Frontend</option>
                        <option value="CTO">CTO</option>
                        <option value="ML">ML</option>
                    </select>
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="is_active" name="is_active" checked={employeeData.is_active} onChange={handleChange} />
                    <label className="form-check-label" htmlFor="is_active">Активный сотрудник</label>
                </div>
                <div className="mt-4">
                    <button type="submit" className="btn btn-primary">Сохранить изменения</button>
                    <Link to={`/employees/${id}`} className="btn btn-secondary ms-2">Отмена</Link>
                </div>
            </form>
        </div>
    );
};

export default EmployeeEdit;