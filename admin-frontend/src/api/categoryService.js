import api from './apiClient';
const API_URL = "/api/categories";

// ✅ Lấy danh sách danh mục
export const getCategories = (params) => api.get(API_URL, { params });

// ✅ Lấy 1 danh mục theo ID
export const getCategoryById = (id) => api.get(`${API_URL}/${id}`);

// ✅ Tạo mới danh mục
export const createCategory = (data) => api.post(API_URL, data);

// ✅ Cập nhật danh mục
export const updateCategory = (id, data) => api.put(`${API_URL}/${id}`, data);

// ✅ Xóa danh mục
export const deleteCategory = (id) => api.delete(`${API_URL}/${id}`);
