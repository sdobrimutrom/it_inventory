import React, { useEffect, useState } from 'react';
import * as api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { Link } from 'react-router-dom';

function ProjectListPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getProjects()
      .then(response => {
        setProjects(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Ошибка при получении проектов:", err);
        setError("Не удалось загрузить список проектов.");
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container">
      <h2>Список проектов</h2>
      <Link to="/projects/new" className="btn btn-primary">Создать проект</Link>
      {projects.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Название проекта</th>
              <th>Менеджер проекта</th>
              <th>Описание</th>
              <th>Дата начала</th>
              <th>Дата окончания</th>
              <th>Активен</th>
              <th>Разработчики</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(project => (
              <tr key={project.id}>
                <td>{project.name}</td>
                <td>{project.project_manager_name || "-"}</td>
                <td>{project.description || "-"}</td>
                <td>{new Date(project.start_date).toLocaleDateString('ru-RU')}</td>
                <td>{project.end_date ? new Date(project.end_date).toLocaleDateString('ru-RU') : "-"}</td>
                <td>
                  <span className={project.is_active ? "true-icon" : "false-icon"}></span>
                </td>
                <td>
                  {project.developers_info && project.developers_info.length > 0 ? (
                    <ul>
                      {project.developers_info.map(dev => (
                        <li key={dev.id}>{dev.first_name} {dev.last_name}</li>
                      ))}
                    </ul>
                  ) : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="no-data">Проекты не найдены.</p>
      )}
    </div>
  );
}

export default ProjectListPage;