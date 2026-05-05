import api from './api';

export const getUnits = (params) => api.get('/units', { params });
export const getUnit = (id) => api.get(`/units/${id}`);
export const createUnit = (data) => api.post('/units', data);
export const updateUnit = (id, data) => api.put(`/units/${id}`, data);
export const deleteUnit = (id) => api.delete(`/units/${id}`);

export const getLessons = (params) => api.get('/lessons', { params });
export const getLesson = (id) => api.get(`/lessons/${id}`);
export const createLesson = (data) => api.post('/lessons', data);
export const updateLesson = (id, data) => api.put(`/lessons/${id}`, data);
export const deleteLesson = (id) => api.delete(`/lessons/${id}`);
export const completeLesson = (id, data) => api.post(`/lessons/${id}/complete`, data);

export const getExercises = (lessonId) => api.get(`/lessons/${lessonId}/exercises`);
export const createExercise = (lessonId, data) => api.post(`/lessons/${lessonId}/exercises`, data);
export const updateExercise = (lessonId, id, data) => api.put(`/lessons/${lessonId}/exercises/${id}`, data);
export const deleteExercise = (lessonId, id) => api.delete(`/lessons/${lessonId}/exercises/${id}`);
export const submitExercise = (id, data) => api.post(`/exercises/${id}/submit`, data);
