// frontend/src/components/ProjectDetail.js (пример)
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ProjectDetail = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const response = await axios.get(`/api/projects/${id}/`);
                setProject(response.data);
            } catch (err) {
                console.error("Error fetching project details:", err);
                setError("Не удалось загрузить данные проекта.");
            } finally {
                setLoading(false);
            }
        };
        fetchProject();
    }, [id]);

    if (loading) return <div className="text-center mt-5">Загрузка информации о проекте...</div>;
    if (error) return <div className="alert alert-danger mt-5">{error}</div>;
    if (!project) return <div className="alert alert-info mt-5">Проект не найден.</div>;

    return (
        <div className="container mt-4">
            <Link to="/projects" className="btn btn-secondary mb-3">
                &larr; Назад к списку проектов
            </Link>
            <Link to={`/projects/${project.id}/edit`} className="btn btn-info">Редактировать</Link>
            <h2 className="mb-4">Детали проекта: {project.name}</h2>

            <div className="card mb-4 shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h4>Основная информация</h4>
                </div>
                <div className="card-body">
                    <p><strong>Описание:</strong> {project.description || 'Нет описания'}</p>
                    <p><strong>Дата начала:</strong> {new Date(project.start_date).toLocaleDateString()}</p>
                    {project.end_date && <p><strong>Дата окончания:</strong> {new Date(project.end_date).toLocaleDateString()}</p>}
                    <p><strong>Активный:</strong> {project.is_active ? 'Да' : 'Нет'}</p>
                </div>
            </div>

            {/* Менеджер проекта */}
            {project.project_manager_info && (
                <div className="card mb-4 shadow-sm">
                    <div className="card-header bg-info text-white">
                        <h4>Менеджер проекта</h4>
                    </div>
                    <div className="card-body">
                        <p className="mb-0">
                            <Link to={`/employees/${project.project_manager_info.id}`}>
                                {project.project_manager_info.first_name} {project.project_manager_info.last_name}
                            </Link>
                            {project.project_manager_info.telegram_username && (
                                <a href={`https://t.me/${project.project_manager_info.telegram_username}`} target="_blank" rel="noopener noreferrer" className="ms-2">
                                    (@{project.project_manager_info.telegram_username})
                                </a>
                            )}
                        </p>
                    </div>
                </div>
            )}
            {!project.project_manager_info && (
                 <div className="card mb-4 shadow-sm">
                    <div className="card-header bg-info text-white">
                        <h4>Менеджер проекта</h4>
                    </div>
                    <div className="card-body text-muted">
                        Менеджер проекта не назначен.
                    </div>
                </div>
            )}


            {/* Разработчики проекта */}
            {project.developers_info && project.developers_info.length > 0 && (
                <div className="card mb-4 shadow-sm">
                    <div className="card-header bg-success text-white">
                        <h4>Разработчики проекта</h4>
                    </div>
                    <ul className="list-group list-group-flush">
                        {project.developers_info.map(dev => (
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
            {project.developers_info && project.developers_info.length === 0 && (
                 <div className="card mb-4 shadow-sm">
                    <div className="card-header bg-success text-white">
                        <h4>Разработчики проекта</h4>
                    </div>
                    <div className="card-body text-muted">
                        В проекте нет разработчиков.
                    </div>
                </div>
            )}

            {/* Здесь можно добавить связанные сервисы */}
            {/* ... */}
        </div>
    );
};

export default ProjectDetail;