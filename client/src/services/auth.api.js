import api from './api';

export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);
export const logout = (refreshToken) => api.post('/auth/logout', { refreshToken });
export const refreshTokens = (refreshToken) => api.post('/auth/refresh', { refreshToken });
export const updateProfile = (id, data) => api.put(`/parents/${id}`, data);
export const getProfile = (id) => api.get(`/parents/${id}`);
