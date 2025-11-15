import api from "./apiClient";

// Các hàm cũ vẫn giữ nguyên
export const getUsers = () => api.get("api/users");
export const getUserById = (id) => api.get(`api/users/${id}`);
export const updateUser = (id, data) => api.put(`api/users/${id}`, data);
export const deleteUser = (id) => api.delete(`api/users/${id}`);

// Hàm tạo user bình thường
export const createUser = (data) => api.post("api/users", data);

// Hàm tạo admin luôn với role = ADMIN
export const createAdmin = (data) => {
  // ép role thành ADMIN
  const adminData = { ...data, role: "ADMIN" };
  return api.post("api/users", adminData);
};
