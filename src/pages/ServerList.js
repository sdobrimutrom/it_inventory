import React, { useEffect, useState } from 'react';
import * as api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { Link } from 'react-router-dom';

function ServerListPage() {
  const [servers, setServers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getServers()
      .then(response => {
        setServers(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Ошибка при получении серверов:", err);
        setError("Не удалось загрузить список серверов.");
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container">
      <h2>Список серверов</h2>
      <Link to="/servers/new" className="btn btn-primary">Добавить сервер</Link>
      {servers.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Имя сервера</th>
              <th>IP-адрес</th>
              <th>ОС</th>
              <th>CPU (ядер)</th>
              <th>RAM (GB)</th>
              <th>Диск (GB)</th>
              <th>Расположение</th>
              <th>Активен</th>
              <th>Описание</th>
            </tr>
          </thead>
          <tbody>
            {servers.map(server => (
              <tr key={server.id}>
                <td>{server.name}</td>
                <td>{server.ip_address}</td>
                <td>{server.os || "-"}</td>
                <td>{server.cpu_cores}</td>
                <td>{server.ram_gb}</td>
                <td>{server.disk_gb}</td>
                <td>{server.location || "-"}</td>
                <td>
                  <span className={server.is_active ? "true-icon" : "false-icon"}></span>
                </td>
                <td>{server.description || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="no-data">Серверы не найдены.</p>
      )}
    </div>
  );
}

export default ServerListPage;