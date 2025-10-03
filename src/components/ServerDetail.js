// frontend/src/components/ServerDetail.js (пример)
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ServerDetail = () => {
    const { id } = useParams();
    const [server, setServer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchServer = async () => {
            try {
                const response = await axios.get(`/api/servers/${id}/`);
                setServer(response.data);
            } catch (err) {
                console.error("Error fetching server details:", err);
                setError("Не удалось загрузить данные сервера.");
            } finally {
                setLoading(false);
            }
        };
        fetchServer();
    }, [id]);

    if (loading) return <div className="text-center mt-5">Загрузка информации о сервере...</div>;
    if (error) return <div className="alert alert-danger mt-5">{error}</div>;
    if (!server) return <div className="alert alert-info mt-5">Сервер не найден.</div>;

    return (
        <div className="container mt-4">
            <Link to="/servers" className="btn btn-secondary mb-3">
                &larr; Назад к списку серверов
            </Link>
            <Link to={`/servers/${server.id}/edit`} className="btn btn-info">Редактировать</Link>
            <h2 className="mb-4">Детали сервера: {server.name}</h2>

            <div className="card mb-4 shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h4>Основная информация</h4>
                </div>
                <div className="card-body">
                    <p><strong>IP-адрес:</strong> {server.ip_address}</p>
                    <p><strong>Операционная система:</strong> {server.os || 'Не указана'}</p>
                    <p><strong>Ядер CPU:</strong> {server.cpu_cores}</p>
                    <p><strong>RAM (GB):</strong> {server.ram_gb}</p>
                    <p><strong>Диск (GB):</strong> {server.disk_gb}</p>
                    <p><strong>Расположение:</strong> {server.location || 'Не указано'}</p>
                    <p><strong>Описание:</strong> {server.description || 'Нет описания'}</p>
                    <p><strong>Активен:</strong> {server.is_active ? 'Да' : 'Нет'}</p>
                </div>
            </div>

            {/* Ответственные сотрудники */}
            {server.responsible_employees_info && server.responsible_employees_info.length > 0 && (
                <div className="card mb-4 shadow-sm">
                    <div className="card-header bg-danger text-white">
                        <h4>Ответственные сотрудники</h4>
                    </div>
                    <ul className="list-group list-group-flush">
                        {server.responsible_employees_info.map(emp => (
                            <li key={emp.id} className="list-group-item">
                                <Link to={`/employees/${emp.id}`}>{emp.first_name} {emp.last_name}</Link> ({emp.role})
                                {emp.telegram_username && (
                                    <a href={`https://t.me/${emp.telegram_username}`} target="_blank" rel="noopener noreferrer" className="ms-2">
                                        (@{emp.telegram_username})
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {server.responsible_employees_info && server.responsible_employees_info.length === 0 && (
                <div className="card mb-4 shadow-sm">
                    <div className="card-header bg-danger text-white">
                        <h4>Ответственные сотрудники</h4>
                    </div>
                    <div className="card-body text-muted">
                        Нет ответственных сотрудников за этот сервер.
                    </div>
                </div>
            )}

            {/* Можете добавить здесь связанные сервисы */}
            {/* ... */}
        </div>
    );
};

export default ServerDetail;