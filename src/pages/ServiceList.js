import React, { useEffect, useState } from 'react';
import * as api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { Link } from 'react-router-dom';

function ServiceListPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getServices()
      .then(response => {
        setServices(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Ошибка при получении сервисов:", err);
        setError("Не удалось загрузить список сервисов.");
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container">
      <h2>Список сервисов</h2>
      <Link to="/services/new" className="btn btn-primary">Создать сервис</Link>
      {services.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Название сервиса</th>
              <th>Проект</th>
              <th>Сервер</th>
              <th>Критичный</th>
              <th>CI/CD</th>
              <th>Blue/Green</th>
              <th>Репозиторий</th>
              <th>Разработчики</th>
              <th>Описание</th>
            </tr>
          </thead>
          <tbody>
            {services.map(service => (
              <tr key={service.id}>
                <td>{service.name}</td>
                <td>{service.project_name}</td>
                <td>{service.server_info ? `${service.server_info.name} (${service.server_info.ip_address})` : "-"}</td>
                <td>
                  <span className={service.is_critical ? "true-icon" : "false-icon"}></span>
                </td>
                <td>
                  <span className={service.has_ci_cd ? "true-icon" : "false-icon"}></span>
                </td>
                <td>
                  <span className={service.has_blue_green ? "true-icon" : "false-icon"}></span>
                </td>
                <td>
                  {service.repository_url ? (
                    <a href={service.repository_url} target="_blank" rel="noopener noreferrer">Ссылка</a>
                  ) : "-"}
                </td>
                <td>
                  {service.developers_info && service.developers_info.length > 0 ? (
                    <ul>
                      {service.developers_info.map(dev => (
                        <li key={dev.id}>{dev.first_name} {dev.last_name}</li>
                      ))}
                    </ul>
                  ) : "-"}
                </td>
                <td>{service.description || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="no-data">Сервисы не найдены.</p>
      )}
    </div>
  );
}

export default ServiceListPage;