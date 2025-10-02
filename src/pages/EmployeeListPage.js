import React, { useEffect, useState } from 'react';
import * as api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getEmployees()
      .then(response => {
        setEmployees(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Ошибка при получении сотрудников:", err);
        setError("Не удалось загрузить список сотрудников.");
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container">
      <h2>Список сотрудников</h2>
      {employees.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Имя</th>
              <th>Фамилия</th>
              <th>Email</th>
              <th>Роль</th>
              <th>Телефон</th>
              <th>Дата найма</th>
              <th>Активен</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(employee => (
              <tr key={employee.id}>
                <td>{employee.first_name}</td>
                <td>{employee.last_name}</td>
                <td>{employee.email}</td>
                <td>{employee.role_display}</td>
                <td>{employee.phone_number || "-"}</td>
                <td>{new Date(employee.hire_date).toLocaleDateString('ru-RU')}</td>
                <td>
                  <span className={employee.is_active ? "true-icon" : "false-icon"}></span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="no-data">Сотрудники не найдены.</p>
      )}
    </div>
  );
}

export default EmployeeListPage;