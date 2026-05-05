import api from './api';

export const getStats = () => api.get('/admin/stats');
export const getLogs = (params) => api.get('/admin/logs', { params });
export const getUsers = (params) => api.get('/admin/users', { params });
