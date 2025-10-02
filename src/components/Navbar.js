import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header>
      <div className="container">
        <h1><Link to="/">IT Инвентаризация</Link></h1>
        <nav>
          <ul>
            <li><Link to="/employees">Сотрудники</Link></li>
            <li><Link to="/projects">Проекты</Link></li>
            <li><Link to="/servers">Серверы</Link></li>
            <li><Link to="/services">Сервисы</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;