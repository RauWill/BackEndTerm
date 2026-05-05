import api from './api';

export const getNotifications = (params) => api.get('/notifications', { params });
export const markRead = (id) => api.patch(`/notifications/${id}`);
export const markAllRead = () => api.patch('/notifications/all');
