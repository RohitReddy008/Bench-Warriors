import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: async (userData: {
    name: string;
    email: string;
    password: string;
    usn: string;
    department: string;
    year: number;
  }) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials: { identifier: string; password: string }) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
};

export const productsAPI = {
  getAll: async (params?: { category?: string; search?: string; status?: string }) => {
    const response = await api.get('/products', { params });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  create: async (productData: any) => {
    const response = await api.post('/products', productData);
    return response.data;
  },

  update: async (id: string, productData: any) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },

  like: async (id: string) => {
    const response = await api.post(`/products/${id}/like`);
    return response.data;
  },
};

export const ordersAPI = {
  getAll: async () => {
    const response = await api.get('/orders');
    return response.data;
  },

  create: async (orderData: {
    productId: string;
    meetingLocation: string;
    meetingTime: string;
  }) => {
    const response = await api.post('/orders', orderData);
    return response.data;
  },

  updateStatus: async (id: string, status: string) => {
    const response = await api.put(`/orders/${id}/status`, { status });
    return response.data;
  },

  addReview: async (id: string, rating: number, review: string) => {
    const response = await api.post(`/orders/${id}/review`, { rating, review });
    return response.data;
  },
};

export default api;
