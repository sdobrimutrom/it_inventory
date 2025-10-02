import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import EmployeeListPage from './pages/EmployeeListPage';
import ProjectListPage from './pages/ProjectListPage';
import ServerListPage from './pages/ServerListPage';
import ServiceListPage from './pages/ServiceListPage';
import './index.css'; // Импортируем общие стили

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/employees" element={<EmployeeListPage />} />
            <Route path="/projects" element={<ProjectListPage />} />
            <Route path="/servers" element={<ServerListPage />} />
            <Route path="/services" element={<ServiceListPage />} />
            {/* Добавьте маршруты для детальных страниц или форм, если будете их делать */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;