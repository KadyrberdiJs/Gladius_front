// src/api/products.js
import api from './client';

export const getHomeData = async () => {
    const response = await api.get('/');
    return response.data;
};

export const getCatalog = async (categorySlug, params = {}) => {
    const response = await api.get(`/catalog/${categorySlug}/`, { params });
    return response.data;
};

export const searchCatalog = async (query, params = {}) => {
    const response = await api.get(`/catalog/search/`, { params: { search: query, ...params } });
    return response.data;
};

export const getProductDetail = async (productId) => {
    const response = await api.get(`/catalog/product/${productId}/`);
    return response.data;
};

export const getProductPrice = async (productId, sizeMl) => {
    const response = await api.get(`/catalog/get-price/${productId}/${sizeMl}/`);
    return response.data;
};
