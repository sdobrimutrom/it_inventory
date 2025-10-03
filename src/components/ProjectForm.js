// frontend/src/components/ProjectForm.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const ProjectForm = () => {
    const { id } = useParams(); // Получаем id из URL, если он есть (режим редактирования)
    const navigate = useNavigate();
    const isEditing = Boolean(id); // Определяем, создаем мы или редактируем

    const [projectData, setProjectData] = useState({
        name: '',
        description: '',
        start_date: new Date().toISOString().split('T')[0], // Сегодняшняя дата по умолчанию
        end_date: '',
        is_active: true,
        project_manager: '', // ID менеджера
        developers: [], // Массив ID разработчиков
    });

    const [employees, setEmployees] = useState([]); // Для хранения списка всех сотрудников
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Загружаем список всех сотрудников для выпадающих списков
                const employeesRes = await axios.get('/api/employees/');
                setEmployees(employeesRes.data);

                // Если это режим редактирования, загружаем данные проекта
                if (isEditing) {
                    const projectRes = await axios.get(`/api/projects/${id}/`);
                    const data = projectRes.data;
                    setProjectData({
                        name: data.name || '',
                        description: data.description || '',
                        start_date: data.start_date || '',
                        end_date: data.end_date || '',
                        is_active: data.is_active,
                        project_manager: data.project_manager || '',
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
        setProjectData(prev => ({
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
        setProjectData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        const dataToSend = {
            ...projectData,
            end_date: projectData.end_date || null, // Отправляем null, если дата пустая
        };

        try {
            if (isEditing) {
                await axios.put(`/api/projects/${id}/`, dataToSend);
            } else {
                await axios.post('/api/projects/', dataToSend);
            }
            navigate('/projects'); // Перенаправляем на список проектов после успеха
        } catch (err) {
            console.error("Ошибка при сохранении проекта:", err.response?.data);
            setError("Ошибка сохранения. " + JSON.stringify(err.response?.data));
        }
    };

    if (loading) return <div>Загрузка...</div>;

    return (
        <div className="container mt-4">
            <h2 className="mb-4">{isEditing ? 'Редактировать проект' : 'Создать новый проект'}</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Название проекта</label>
                    <input type="text" className="form-control" name="name" value={projectData.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="description" className="form-label">Описание</label>
                    <textarea className="form-control" name="description" value={projectData.description} onChange={handleChange} />
                </div>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label htmlFor="start_date" className="form-label">Дата начала</label>
                        <input type="date" className="form-control" name="start_date" value={projectData.start_date} onChange={handleChange} required/>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label htmlFor="end_date" className="form-label">Дата окончания</label>
                        <input type="date" className="form-control" name="end_date" value={projectData.end_date} onChange={handleChange} />
                    </div>
                </div>
                <div className="mb-3">
                    <label htmlFor="project_manager" className="form-label">Менеджер проекта</label>
                    <select className="form-select" name="project_manager" value={projectData.project_manager} onChange={handleChange}>
                        <option value="">-- Выберите менеджера --</option>
                        {employees.map(emp => (
                            <option key={emp.id} value={emp.id}>{emp.first_name} {emp.last_name}</option>
                        ))}
                    </select>
                </div>
                <div className="mb-3">
                    <label htmlFor="developers" className="form-label">Разработчики</label>
                    <select multiple className="form-select" style={{ height: '150px' }} name="developers" value={projectData.developers} onChange={handleMultiSelectChange}>
                        {employees.map(emp => (
                            <option key={emp.id} value={emp.id}>{emp.first_name} {emp.last_name}</option>
                        ))}
                    </select>
                    <div className="form-text">Удерживайте Ctrl (или Cmd на Mac) для выбора нескольких разработчиков.</div>
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" name="is_active" checked={projectData.is_active} onChange={handleChange} />
                    <label className="form-check-label" htmlFor="is_active">Активный проект</label>
                </div>

                <div className="mt-4">
                    <button type="submit" className="btn btn-primary">{isEditing ? 'Сохранить изменения' : 'Создать проект'}</button>
                    <Link to="/projects" className="btn btn-secondary ms-2">Отмена</Link>
                </div>
            </form>
        </div>
    );
};

export default ProjectForm;