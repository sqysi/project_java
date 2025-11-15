// src/services/authService.js
import api from './apiClient';


const authService = {
  // Login
  login: async (credentials) => {
    try {
      const response = await api.post('/api/auth/login', credentials);

      // Giả sử backend trả token trong body: { username, email, role, token }
      const { username, email, role, token } = response.data;

      if (!token) {
        throw new Error('Không nhận được token từ server');
      }

      // Lưu token và user info vào localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ username, email, role }));

      return { username, email, role };
    } catch (error) {
      if (error.response) {
        // Server trả lỗi
        if (error.response.status === 401) {
          throw new Error('Tên đăng nhập hoặc mật khẩu không đúng');
        } else {
          throw new Error(error.response.data?.message || 'Đăng nhập thất bại');
        }
      } else if (error.request) {
        // Không nhận được response
        throw new Error('Không thể kết nối đến server');
      } else {
        // Lỗi khác
        throw new Error('Đăng nhập thất bại: ' + error.message);
      }
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Lấy thông tin user hiện tại
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    if (userStr) return JSON.parse(userStr);
    return null;
  },

  // Kiểm tra đã login chưa
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  // Kiểm tra role admin
  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user && user.role === 'ADMIN';
  },

  // Ví dụ fetch products
  fetchProducts: async () => {
    try {
      const response = await api.get('/api/products');
      return response.data;
    } catch (error) {
      console.error('Fetch products error:', error);
      throw error;
    }
  },
};

export default authService;
