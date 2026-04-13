// src/api/orders.js
import api from './client';

export const createOrder = async (orderData) => {
    const response = await api.post('/order/create-order/', orderData);
    return response.data;
};
