import api from './axios';

export const getProfile = async () => {
    const response = await api.get('/user/me');
    return response.data;
};

export const getApiKeys = async () => {
    const response = await api.get('/user/keys');
    return response.data;
};

export const createApiKey = async (name) => {
    const response = await api.post('/user/keys', { name });
    return response.data;
};

export const deleteApiKey = async (id) => {
    const response = await api.delete(`/user/keys/${id}`);
    return response.data;
};
