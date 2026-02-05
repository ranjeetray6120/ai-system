import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_API,
    timeout: 300000, // 5 minutes
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: Attach Token if exists
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        const apiKey = localStorage.getItem('apiKey');
        if (apiKey) {
            config.headers['X-API-KEY'] = apiKey;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
