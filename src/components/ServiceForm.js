// frontend/src/components/ServiceForm.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const ServiceForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const [serviceData, setServiceData] = useState({
        name: '',
        description: '',
        project: '',
        server: '',
        repository_url: '',
        is_critical: false,
        has_ci_cd: false,
        has_blue_green: false,
        developers: [],
    });

    // Состояния для хранения списков
    const [projects, setProjects] = useState([]);
    const [servers, setServers] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Используем Promise.all для параллельной загрузки всех зависимостей
                const [projectsRes, serversRes, employeesRes] = await Promise.all([
                    axios.get('/api/projects/'),
                    axios.get('/api/servers/'),
                    axios.get('/api/employees/')
                ]);
                setProjects(projectsRes.data);
                setServers(serversRes.data);
                setEmployees(employeesRes.data);
                
                // Если редактирование, загружаем данные самого сервиса
                if (isEditing) {
                    const serviceRes = await axios.get(`/api/services/${id}/`);
                    const data = serviceRes.data;
                    setServiceData({
                        name: data.name || '',
                        description: data.description || '',
                        project: data.project || '',
                        server: data.server || '',
                        repository_url: data.repository_url || '',
                        is_critical: data.is_critical,
                        has_ci_cd: data.has_ci_cd,
                        has_blue_green: data.has_blue_green,
                        developers: data.developers || [],
                    });
                }
            } catch (err) {
                console.error("Ошибка при загрузке данных:", err);
                setError("Не удалось загрузить данные. Проверьте консоль.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, isEditing]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setServiceData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleMultiSelectChange = (e) => {
        const { name, options } = e.target;
        const value = [];
        for (let i = 0, l = options.length; i < l; i++) {
            if (options[i].selected) {
                value.push(options[i].value);
            }
        }
        setServiceData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        // Отправляем null, если сервер не выбран
        const dataToSend = {
            ...serviceData,
            server: serviceData.server || null,
        };

        try {
            if (isEditing) {
                await axios.put(`/api/services/${id}/`, dataToSend);
            } else {
                await axios.post('/api/services/', dataToSend);
            }
            navigate('/services');
        } catch (err) {
            console.error("Ошибка при сохранении сервиса:", err.response?.data);
            setError("Ошибка сохранения. " + JSON.stringify(err.response?.data));
        }
    };

    if (loading) return <div>Загрузка...</div>;

    return (
        <div className="container mt-4">
            <h2 className="mb-4">{isEditing ? 'Редактировать сервис' : 'Создать новый сервис'}</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Название сервиса</label>
                    <input type="text" className="form-control" name="name" value={serviceData.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="description" className="form-label">Описание</label>
                    <textarea className="form-control" name="description" value={serviceData.description} onChange={handleChange} />
                </div>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label htmlFor="project" className="form-label">Проект</label>
                        <select className="form-select" name="project" value={serviceData.project} onChange={handleChange} required>
                            <option value="">-- Выберите проект --</option>
                            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label htmlFor="server" className="form-label">Сервер</label>
                        <select className="form-select" name="server" value={serviceData.server} onChange={handleChange}>
                            <option value="">-- Не назначен --</option>
                            {servers.map(s => <option key={s.id} value={s.id}>{s.name} ({s.ip_address})</option>)}
                        </select>
                    </div>
                </div>
                 <div className="mb-3">
                    <label htmlFor="repository_url" className="form-label">URL репозитория</label>
                    <input type="url" className="form-control" name="repository_url" value={serviceData.repository_url} onChange={handleChange} />
                </div>
                <div className="mb-3">
                    <label htmlFor="developers" className="form-label">Разработчики сервиса</label>
                    <select multiple className="form-select" style={{ height: '150px' }} name="developers" value={serviceData.developers} onChange={handleMultiSelectChange}>
                        {employees.map(emp => (
                            <option key={emp.id} value={emp.id}>{emp.first_name} {emp.last_name}</option>
                        ))}
                    </select>
                    <div className="form-text">Удерживайте Ctrl (или Cmd на Mac) для выбора нескольких разработчиков.</div>
                </div>
                <div className="d-flex justify-content-start gap-4 mt-3">
                    <div className="form-check">
                        <input type="checkbox" className="form-check-input" name="is_critical" checked={serviceData.is_critical} onChange={handleChange} />
                        <label className="form-check-label" htmlFor="is_critical">Критичный сервис</label>
                    </div>
                    <div className="form-check">
                        <input type="checkbox" className="form-check-input" name="has_ci_cd" checked={serviceData.has_ci_cd} onChange={handleChange} />
                        <label className="form-check-label" htmlFor="has_ci_cd">Есть CI/CD</label>
                    </div>
                    <div className="form-check">
                        <input type="checkbox" className="form-check-input" name="has_blue_green" checked={serviceData.has_blue_green} onChange={handleChange} />
                        <label className="form-check-label" htmlFor="has_blue_green">Есть Blue/Green</label>
                    </div>
                </div>

                <div className="mt-4">
                    <button type="submit" className="btn btn-primary">{isEditing ? 'Сохранить изменения' : 'Создать сервис'}</button>
                    <Link to="/services" className="btn btn-secondary ms-2">Отмена</Link>
                </div>
            </form>
        </div>
    );
};

export default ServiceForm;