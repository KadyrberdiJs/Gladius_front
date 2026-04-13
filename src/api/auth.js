// src/api/auth.js
import api from './client';

export const login = async (credentials) => {
    const response = await api.post('/user/login/', credentials);
    if (response.data.access && response.data.refresh) {
        localStorage.setItem('access', response.data.access);
        localStorage.setItem('refresh', response.data.refresh);
    }
    return response.data;
};

export const registerUser = async (data) => {
    const response = await api.post('/user/register/', data);
    if (response.data.access && response.data.refresh) {
        localStorage.setItem('access', response.data.access);
        localStorage.setItem('refresh', response.data.refresh);
    }
    return response.data;
};

export const logout = async () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    window.location.href = '/';
};

export const getProfile = async () => {
    const response = await api.get('/user/profile/');
    return response.data;
};

export const updateProfile = async (data) => {
    const response = await api.put('/user/profile/', data, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
};
