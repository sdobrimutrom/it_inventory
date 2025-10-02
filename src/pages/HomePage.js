import React from 'react';
import { Link } from 'react-router-dom'; // <-- ДОБАВИТЬ ЭТУ СТРОКУ

function HomePage() {
  return (
    <div className="container">
      <h2>Добро пожаловать в систему инвентаризации IT-отдела!</h2>
      <p>Используйте навигацию выше для просмотра информации о сотрудниках, проектах, серверах и сервисах.</p>
      <h3>Быстрые ссылки:</h3>
      <ul>
        <li><Link to="/employees">Просмотр списка сотрудников</Link></li>
        <li><Link to="/projects">Просмотр списка проектов</Link></li>
        <li><Link to="/servers">Просмотр списка серверов</Link></li>
        <li><Link to="/services">Просмотр списка сервисов</Link></li>
      </ul>
    </div>
  );
}

export default HomePage;