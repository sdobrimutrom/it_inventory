// frontend/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import EmployeeList from './pages/EmployeeList'; // Предполагаемый компонент
import EmployeeDetail from './components/EmployeeDetail'; // Создадим этот компонент
import EmployeeEdit from './components/EmployeeEdit';
import ProjectList from './pages/ProjectList'; // Предполагаемый компонент
import ProjectDetail from './components/ProjectDetail'; // Обновим/создадим этот компонент
import ProjectForm from './components/ProjectForm';
import ServerList from './pages/ServerList'; // Предполагаемый компонент
import ServerDetail from './components/ServerDetail'; // Обновим/создадим этот компонент
import ServerForm from './components/ServerForm'; 
import ServiceList from './pages/ServiceList';
import ServiceDetail from './components/ServiceDetail';
import ServiceForm from './components/ServiceForm';

import 'bootstrap/dist/css/bootstrap.min.css'; // Импорт Bootstrap CSS

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">IT Инвентаризация</Link>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/employees">Сотрудники</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/projects">Проекты</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/servers">Серверы</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">Сервисы</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} /> {/* Простая домашняя страница */}
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/employees/:id" element={<EmployeeDetail />} />
          <Route path="/employees/:id/edit" element={<EmployeeEdit />} />
          <Route path="/projects" element={<ProjectList />} />
          <Route path="/projects/new" element={<ProjectForm />} /> 
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/projects/:id/edit" element={<ProjectForm />} />
          <Route path="/servers" element={<ServerList />} />
          <Route path="/servers/new" element={<ServerForm />} /> 
          <Route path="/servers/:id" element={<ServerDetail />} />
          <Route path="/servers/:id/edit" element={<ServerForm />} />
          <Route path="/services" element={<ServiceList />} />
          <Route path="/services/new" element={<ServiceForm />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/services/:id/edit" element={<ServiceForm />} /> 
        </Routes>
      </div>
    </Router>
  );
}

// Простая домашняя страница
const Home = () => (
    <div className="jumbotron">
        <h1 className="display-4">Добро пожаловать в IT Инвентаризацию!</h1>
        <p className="lead">Управляйте сотрудниками, проектами, серверами и сервисами.</p>
        <hr className="my-4" />
        <p>Используйте навигацию выше для перехода к разделам.</p>
    </div>
);

export default App;