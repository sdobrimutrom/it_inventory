// frontend/src/components/EmployeeDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const EmployeeDetail = () => {
    const { id } = useParams();
    const [employee, setEmployee] = useState(null);
    const [managedProjects, setManagedProjects] = useState([]);
    const [developedProjects, setDevelopedProjects] = useState([]);
    const [developedServices, setDevelopedServices] = useState([]);
    const [managedServers, setManagedServers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEmployeeDetails = async () => {
            try {
                const employeeRes = await axios.get(`/api/employees/${id}/`);
                setEmployee(employeeRes.data);

                const managedProjectsRes = await axios.get(`/api/employees/${id}/managed_projects/`);
                setManagedProjects(managedProjectsRes.data);

                const developedProjectsRes = await axios.get(`/api/employees/${id}/developed_projects/`);
                setDevelopedProjects(developedProjectsRes.data);

                const developedServicesRes = await axios.get(`/api/employees/${id}/developed_services/`);
                setDevelopedServices(developedServicesRes.data);

                const managedServersRes = await axios.get(`/api/employees/${id}/managed_servers/`);
                setManagedServers(managedServersRes.data);

            } catch (err) {
                console.error("Error fetching employee details:", err);
                setError("Не удалось загрузить данные сотрудника.");
            } finally {
                setLoading(false);
            }
        };

        fetchEmployeeDetails();
    }, [id]);

    if (loading) return <div className="text-center mt-5">Загрузка информации о сотруднике...</div>;
    if (error) return <div className="alert alert-danger mt-5">{error}</div>;
    if (!employee) return <div className="alert alert-info mt-5">Сотрудник не найден.</div>;

    return (
        <div className="container mt-4">
            <Link to="/employees" className="btn btn-secondary mb-3">
                &larr; Назад к списку сотрудников
            </Link>
            <h2 className="mb-4">Детали сотрудника: {employee.first_name} {employee.last_name}</h2>

            {/* Основная информация */}
            <div className="card mb-4 shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h4>Основная информация</h4>
                </div>
                <div className="card-body">
                    <p><strong>Email:</strong> {employee.email}</p>
                    <p><strong>Роль:</strong> {employee.role_display}</p>
                    {employee.phone_number && <p><strong>Телефон:</strong> {employee.phone_number}</p>}
                    {employee.telegram_username && (
                        <p>
                            <strong>Telegram:</strong>
                            <a href={`https://t.me/${employee.telegram_username}`} target="_blank" rel="noopener noreferrer" className="ms-2">
                                @{employee.telegram_username}
                            </a>
                        </p>
                    )}
                    <p><strong>Дата найма:</strong> {new Date(employee.hire_date).toLocaleDateString()}</p>
                    <p><strong>Статус:</strong> {employee.is_active ? 'Активный' : 'Неактивный'}</p>
                </div>
            </div>

            {/* Проекты, где менеджер */}
            <div className="card mb-4 shadow-sm">
                <div className="card-header bg-info text-white">
                    <h4>Управляемые проекты ({managedProjects.length})</h4>
                </div>
                <ul className="list-group list-group-flush">
                    {managedProjects.length > 0 ? (
                        managedProjects.map(project => (
                            <li key={project.id} className="list-group-item d-flex justify-content-between align-items-center">
                                <div>
                                    <Link to={`/projects/${project.id}`} className="fw-bold">{project.name}</Link>
                                    <p className="text-muted mb-0">{project.description ? project.description.substring(0, 100) + (project.description.length > 100 ? '...' : '') : 'Нет описания'}</p>
                                </div>
                                <span className="badge bg-primary rounded-pill">Менеджер</span>
                            </li>
                        ))
                    ) : (
                        <li className="list-group-item text-muted">Не управляет проектами.</li>
                    )}
                </ul>
            </div>

            {/* Проекты, где разработчик */}
            <div className="card mb-4 shadow-sm">
                <div className="card-header bg-success text-white">
                    <h4>Проекты, где участвует как разработчик ({developedProjects.length})</h4>
                </div>
                <ul className="list-group list-group-flush">
                    {developedProjects.length > 0 ? (
                        developedProjects.map(project => (
                            <li key={project.id} className="list-group-item d-flex justify-content-between align-items-center">
                                <div>
                                    <Link to={`/projects/${project.id}`} className="fw-bold">{project.name}</Link>
                                    <p className="text-muted mb-0">{project.description ? project.description.substring(0, 100) + (project.description.length > 100 ? '...' : '') : 'Нет описания'}</p>
                                </div>
                                <span className="badge bg-success rounded-pill">Разработчик</span>
                            </li>
                        ))
                    ) : (
                        <li className="list-group-item text-muted">Не участвует как разработчик.</li>
                    )}
                </ul>
            </div>

            {/* Сервисы, где разработчик */}
            <div className="card mb-4 shadow-sm">
                <div className="card-header bg-warning text-dark">
                    <h4>Разрабатываемые сервисы ({developedServices.length})</h4>
                </div>
                <ul className="list-group list-group-flush">
                    {developedServices.length > 0 ? (
                        developedServices.map(service => (
                            <li key={service.id} className="list-group-item d-flex justify-content-between align-items-center">
                                <div>
                                    <Link to={`/services/${service.id}`} className="fw-bold">{service.name}</Link>
                                    <p className="text-muted mb-0">Проект: {service.project_name}</p>
                                </div>
                                <span className="badge bg-warning rounded-pill">Разработчик</span>
                            </li>
                        ))
                    ) : (
                        <li className="list-group-item text-muted">Не разрабатывает сервисы.</li>
                    )}
                </ul>
            </div>

            {/* Серверы, за которые ответственен */}
            <div className="card mb-4 shadow-sm">
                <div className="card-header bg-danger text-white">
                    <h4>Ответственные серверы ({managedServers.length})</h4>
                </div>
                <ul className="list-group list-group-flush">
                    {managedServers.length > 0 ? (
                        managedServers.map(server => (
                            <li key={server.id} className="list-group-item d-flex justify-content-between align-items-center">
                                <div>
                                    <Link to={`/servers/${server.id}`} className="fw-bold">{server.name}</Link>
                                    <p className="text-muted mb-0">IP: {server.ip_address} | ОС: {server.os}</p>
                                </div>
                                <span className="badge bg-danger rounded-pill">Ответственный</span>
                            </li>
                        ))
                    ) : (
                        <li className="list-group-item text-muted">Не отвечает за серверы.</li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default EmployeeDetail;