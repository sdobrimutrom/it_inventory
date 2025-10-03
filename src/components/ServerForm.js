// frontend/src/components/ServerForm.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const ServerForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const [serverData, setServerData] = useState({
        name: '',
        ip_address: '',
        description: '',
        os: '',
        cpu_cores: 1,
        ram_gb: 1,
        disk_gb: 100,
        location: '',
        is_active: true,
        responsible_employees: [],
    });

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const employeesRes = await axios.get('/api/employees/');
                setEmployees(employeesRes.data);

                if (isEditing) {
                    const serverRes = await axios.get(`/api/servers/${id}/`);
                    const data = serverRes.data;
                    setServerData({
                        name: data.name || '',
                        ip_address: data.ip_address || '',
                        description: data.description || '',
                        os: data.os || '',
                        cpu_cores: data.cpu_cores || 1,
                        ram_gb: data.ram_gb || 1,
                        disk_gb: data.disk_gb || 100,
                        location: data.location || '',
                        is_active: data.is_active,
                        responsible_employees: data.responsible_employees || [],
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
        setServerData(prev => ({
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
        setServerData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            if (isEditing) {
                await axios.put(`/api/servers/${id}/`, serverData);
            } else {
                await axios.post('/api/servers/', serverData);
            }
            navigate('/servers');
        } catch (err) {
            console.error("Ошибка при сохранении сервера:", err.response?.data);
            setError("Ошибка сохранения. " + JSON.stringify(err.response?.data));
        }
    };

    if (loading) return <div>Загрузка...</div>;

    return (
        <div className="container mt-4">
            <h2 className="mb-4">{isEditing ? 'Редактировать сервер' : 'Добавить новый сервер'}</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-8 mb-3">
                        <label htmlFor="name" className="form-label">Имя сервера</label>
                        <input type="text" className="form-control" name="name" value={serverData.name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-4 mb-3">
                        <label htmlFor="ip_address" className="form-label">IP-адрес</label>
                        <input type="text" className="form-control" name="ip_address" value={serverData.ip_address} onChange={handleChange} required />
                    </div>
                </div>
                <div className="mb-3">
                    <label htmlFor="description" className="form-label">Описание/Назначение</label>
                    <textarea className="form-control" name="description" value={serverData.description} onChange={handleChange} />
                </div>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label htmlFor="os" className="form-label">Операционная система</label>
                        <input type="text" className="form-control" name="os" value={serverData.os} onChange={handleChange} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label htmlFor="location" className="form-label">Расположение (ЦОД/стойка)</label>
                        <input type="text" className="form-control" name="location" value={serverData.location} onChange={handleChange} />
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-4 mb-3">
                        <label htmlFor="cpu_cores" className="form-label">Ядер CPU</label>
                        <input type="number" min="1" className="form-control" name="cpu_cores" value={serverData.cpu_cores} onChange={handleChange} required />
                    </div>
                    <div className="col-md-4 mb-3">
                        <label htmlFor="ram_gb" className="form-label">RAM (GB)</label>
                        <input type="number" min="1" className="form-control" name="ram_gb" value={serverData.ram_gb} onChange={handleChange} required />
                    </div>
                    <div className="col-md-4 mb-3">
                        <label htmlFor="disk_gb" className="form-label">Диск (GB)</label>
                        <input type="number" min="1" className="form-control" name="disk_gb" value={serverData.disk_gb} onChange={handleChange} required />
                    </div>
                </div>

                <div className="mb-3">
                    <label htmlFor="responsible_employees" className="form-label">Ответственные сотрудники</label>
                    <select multiple className="form-select" style={{ height: '150px' }} name="responsible_employees" value={serverData.responsible_employees} onChange={handleMultiSelectChange}>
                        {employees.map(emp => (
                            <option key={emp.id} value={emp.id}>{emp.first_name} {emp.last_name}</option>
                        ))}
                    </select>
                    <div className="form-text">Удерживайте Ctrl (или Cmd на Mac) для выбора нескольких сотрудников.</div>
                </div>
                
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" name="is_active" checked={serverData.is_active} onChange={handleChange} />
                    <label className="form-check-label" htmlFor="is_active">Активен</label>
                </div>

                <div className="mt-4">
                    <button type="submit" className="btn btn-primary">{isEditing ? 'Сохранить изменения' : 'Создать сервер'}</button>
                    <Link to="/servers" className="btn btn-secondary ms-2">Отмена</Link>
                </div>
            </form>
        </div>
    );
};

export default ServerForm;