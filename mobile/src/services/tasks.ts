import api from './api';

export const getTasks = async (filters: any = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/tasks?${params}`);
    return response.data;
};

export const createTask = async (task: any) => {
    const response = await api.post('/tasks', task);
    return response.data;
};

export const updateTaskApi = async (id: string, updates: any) => {
    const response = await api.patch(`/tasks/${id}`, updates);
    return response.data;
};

export const deleteTaskApi = async (id: string) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
};
