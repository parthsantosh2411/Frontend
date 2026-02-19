/**
 * API Service Layer
 * All HTTP requests to the backend API Gateway go through here.
 * Automatically attaches JWT token from Cognito session.
 */
import axios from 'axios';
import { getJwtToken } from './cognitoAuth';

const API_BASE = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach JWT token to every request
api.interceptors.request.use(async (config) => {
  try {
    const token = await getJwtToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // No token available — proceed without auth header (for public endpoints)
  }
  return config;
});

// Response interceptor — handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clear session
      sessionStorage.removeItem('rp_user');
      sessionStorage.removeItem('rp_otp_verified');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─── Auth Endpoints ───
export const authAPI = {
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  verifyOtp: (email, code, tempToken) =>
    api.post('/auth/verify-otp', { email, code, tempToken }),
};

// ─── Insights / Dashboard Endpoints ───
export const insightsAPI = {
  getInsights: (brand) =>
    api.get('/insights', { params: brand ? { brand } : {} }),
  getReviews: (brand, product) =>
    api.get('/reviews', { params: { brand, product } }),
};

// ─── Review Link (Public) Endpoints ───
export const reviewAPI = {
  validateToken: (token) =>
    api.get(`/review/validate/${token}`),
  submitReview: (token, data) =>
    api.post('/review/submit', { token, ...data }),
};

// ─── User Management Endpoints ───
export const usersAPI = {
  getUsers: (brand) =>
    api.get('/users', { params: brand ? { brand } : {} }),
  createUser: (userData) =>
    api.post('/users', userData),
  deleteUser: (userId) =>
    api.delete(`/users/${userId}`),
};

export default api;
