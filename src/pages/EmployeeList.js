// frontend/src/components/EmployeeList.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/employees/');
                setEmployees(response.data);
            } catch (err) {
                console.error("Error fetching employees:", err);
                setError("Не удалось загрузить список сотрудников.");
            } finally {
                setLoading(false);
            }
        };
        fetchEmployees();
    }, []);

    if (loading) return <div>Загрузка сотрудников...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return (
        <div>
            <h2 className="mb-4">Список сотрудников</h2>
            <Link to="/employees/new" className="btn btn-primary mb-3">Добавить сотрудника</Link> {/* Если есть форма создания */}
            {employees.length === 0 ? (
                <p>Сотрудники не найдены.</p>
            ) : (
                <table className="table table-striped table-hover">
                    <thead>
                        <tr>
                            <th>Имя</th>
                            <th>Фамилия</th>
                            <th>Email</th>
                            <th>Telegram</th>
                            <th>Роль</th>
                            <th>Активен</th>
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(employee => (
                            <tr key={employee.id}>
                                <td><Link to={`/employees/${employee.id}`}>{employee.first_name}</Link></td>
                                <td>{employee.last_name}</td>
                                <td>{employee.email}</td>
                                <td>
                                    {employee.telegram_username ? (
                                        <a href={`https://t.me/${employee.telegram_username}`} target="_blank" rel="noopener noreferrer">
                                            {employee.telegram_username}
                                        </a>
                                    ) : '—'}
                                </td>
                                <td>{employee.role_display}</td>
                                <td>{employee.is_active ? 'Да' : 'Нет'}</td>
                                <td>
                                    <Link to={`/employees/${employee.id}/edit`} className="btn btn-sm btn-info me-2">Редактировать</Link>
                                    <button className="btn btn-sm btn-danger">Удалить</button> {/* Добавьте логику удаления */}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default EmployeeList;