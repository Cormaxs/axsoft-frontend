import axios from 'axios';

const api = axios.create({
    baseURL: 'https://axsoft.facstock.com/api' //https://axsoft.facstock.com/api   http://localhost:5000/api
});

// Interceptor para inyectar el Token Bearer en cada petición
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; // <--- Importante
    }
    return config;
});

export default api;