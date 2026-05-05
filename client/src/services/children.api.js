import api from './api';

export const getChildren = (parentId) => api.get(`/parents/${parentId}/children`);
export const createChild = (data) => api.post('/children', data);
export const updateChild = (id, data) => api.put(`/children/${id}`, data);
export const deleteChild = (id) => api.delete(`/children/${id}`);
export const getChildProgress = (id, params) => api.get(`/children/${id}/progress`, { params });
export const getChildBadges = (id) => api.get(`/children/${id}/badges`);
export const getLeaderboard = (ageGroup) => api.get('/leaderboard', { params: { ageGroup } });
