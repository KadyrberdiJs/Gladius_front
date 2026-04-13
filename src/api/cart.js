// src/api/cart.js
import api from './client';

export const getCart = async () => {
    const response = await api.get('/cart/');
    return response.data;
};

export const addToCart = async (data) => {
    const response = await api.post('/cart/add/', data);
    return response.data;
};

export const removeFromCart = async (itemId) => {
    const response = await api.delete(`/cart/remove/${itemId}/`);
    return response.data;
};
