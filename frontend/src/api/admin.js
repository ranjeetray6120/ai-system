import api from './axios';

export const getSystemStats = async () => {
    const response = await api.get('/api/admin/stats');
    return response.data;
};

export const getAllUsers = async () => {
    const response = await api.get('/api/admin/users');
    return response.data;
};
