import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api'; // Убедитесь, что это соответствует вашему Django URL

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getEmployees = () => api.get('/employees/');
export const getProjects = () => api.get('/projects/');
export const getServers = () => api.get('/servers/');
export const getServices = () => api.get('/services/');

// Если нужны методы для создания/обновления/удаления:
// export const createEmployee = (data) => api.post('/employees/', data);
// export const updateEmployee = (id, data) => api.put(`/employees/${id}/`, data);
// export const deleteEmployee = (id) => api.delete(`/employees/${id}/`);