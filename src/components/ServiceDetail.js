// frontend/src/components/ServiceDetail.js (пример)
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ServiceDetail = () => {
    const { id } = useParams();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchService = async () => {
            try {
                const response = await axios.get(`/api/services/${id}/`);
                setService(response.data);
            } catch (err) {
                console.error("Error fetching service details:", err);
                setError("Не удалось загрузить данные сервиса.");
            } finally {
                setLoading(false);
            }
        };
        fetchService();
    }, [id]);

    if (loading) return <div className="text-center mt-5">Загрузка информации о сервисе...</div>;
    if (error) return <div className="alert alert-danger mt-5">{error}</div>;
    if (!service) return <div className="alert alert-info mt-5">Сервис не найден.</div>;

    return (
        <div className="container mt-4">
            <Link to="/services" className="btn btn-secondary mb-3">
                &larr; Назад к списку сервисов
            </Link>
            <Link to={`/services/${service.id}/edit`} className="btn btn-info">Редактировать</Link>
            <h2 className="mb-4">Детали сервиса: {service.name}</h2>

            <div className="card mb-4 shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h4>Основная информация</h4>
                </div>
                <div className="card-body">
                    <p><strong>Проект:</strong> <Link to={`/projects/${service.project}`}>{service.project_name}</Link></p>
                    {service.server_info && (
                        <p><strong>Сервер:</strong> <Link to={`/servers/${service.server_info.id}`}>{service.server_info.name} ({service.server_info.ip_address})</Link></p>
                    )}
                    {!service.server_info && <p><strong>Сервер:</strong> Не назначен</p>}
                    <p><strong>Описание:</strong> {service.description || 'Нет описания'}</p>
                    <p><strong>Критичный:</strong> {service.is_critical ? 'Да' : 'Нет'}</p>
                    <p><strong>CI/CD:</strong> {service.has_ci_cd ? 'Да' : 'Нет'}</p>
                    <p><strong>Blue/Green Deployment:</strong> {service.has_blue_green ? 'Да' : 'Нет'}</p>
                    {service.repository_url && (
                        <p>
                            <strong>Репозиторий:</strong>
                            <a href={service.repository_url} target="_blank" rel="noopener noreferrer" className="ms-2">
                                {service.repository_url}
                            </a>
                        </p>
                    )}
                </div>
            </div>

            {/* Разработчики сервиса */}
            {service.developers_info && service.developers_info.length > 0 && (
                <div className="card mb-4 shadow-sm">
                    <div className="card-header bg-success text-white">
                        <h4>Разработчики сервиса</h4>
                    </div>
                    <ul className="list-group list-group-flush">
                        {service.developers_info.map(dev => (
                            <li key={dev.id} className="list-group-item">
                                <Link to={`/employees/${dev.id}`}>{dev.first_name} {dev.last_name}</Link>
                                {dev.telegram_username && (
                                    <a href={`https://t.me/${dev.telegram_username}`} target="_blank" rel="noopener noreferrer" className="ms-2">
                                        (@{dev.telegram_username})
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {service.developers_info && service.developers_info.length === 0 && (
                <div className="card mb-4 shadow-sm">
                    <div className="card-header bg-success text-white">
                        <h4>Разработчики сервиса</h4>
                    </div>
                    <div className="card-body text-muted">
                        В сервисе нет разработчиков.
                    </div>
                </div>
            )}
        </div>
    );
};

export default ServiceDetail;