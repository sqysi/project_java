import api from './apiClient';
import axios from 'axios';

const API_URL = "http://localhost:8080/api/products";

export const getProducts = (params) => api.get('/api/products', { params });
export const getProductById = (id) => api.get(`/api/products/${id}`);
export const createProduct = (data) => api.post('/api/products', data);
export const updateProduct = (id, data) => api.put(`/api/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/api/products/${id}`);

// 📸 Upload ảnh sản phẩm
export const uploadProductImage = (id, formData) =>
  axios.post(`${API_URL}/${id}/image`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
