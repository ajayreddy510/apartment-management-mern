import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
const API_URL = `${API_BASE}/api`;

// Set up axios instance with default configuration
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor to add token to requests
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API calls
export const authAPI = {
  register: (data) => axiosInstance.post('/auth/register', data),
  login: (data) => axiosInstance.post('/auth/login', data),
  logout: () => axiosInstance.post('/auth/logout'),
  getProfile: () => axiosInstance.get('/auth/profile'),
  updateProfile: (data) => axiosInstance.put('/auth/profile', data),
  getLoginHistory: (params) => axiosInstance.get('/auth/login-history', { params }),
  getAllLoginHistory: (params) => axiosInstance.get('/auth/all-login-history', { params })
};

// Apartment API calls
export const apartmentAPI = {
  getAllApartments: () => axiosInstance.get('/apartments'),
  getApartmentById: (id) => axiosInstance.get(`/apartments/${id}`),
  createApartment: (data) => axiosInstance.post('/apartments', data),
  updateApartment: (id, data) => axiosInstance.put(`/apartments/${id}`, data),
  deleteApartment: (id) => axiosInstance.delete(`/apartments/${id}`)
};

// Maintenance API calls
export const maintenanceAPI = {
  getAllRequests: () => axiosInstance.get('/maintenance'),
  getRequestsByResident: (residentId) => axiosInstance.get(`/maintenance/resident/${residentId}`),
  createRequest: (data) => axiosInstance.post('/maintenance', data),
  updateRequest: (id, data) => axiosInstance.put(`/maintenance/${id}`, data),
  deleteRequest: (id) => axiosInstance.delete(`/maintenance/${id}`)
};

// Payment API calls
export const paymentAPI = {
  getAllPayments: () => axiosInstance.get('/payments'),
  getPaymentsByResident: (residentId) => axiosInstance.get(`/payments/resident/${residentId}`),
  createPayment: (data) => axiosInstance.post('/payments', data),
  updatePayment: (id, data) => axiosInstance.put(`/payments/${id}`, data),
  deletePayment: (id) => axiosInstance.delete(`/payments/${id}`)
};

// Notice API calls
export const noticeAPI = {
  getAllNotices: () => axiosInstance.get('/notices'),
  getNoticeById: (id) => axiosInstance.get(`/notices/${id}`),
  createNotice: (data) => axiosInstance.post('/notices', data),
  updateNotice: (id, data) => axiosInstance.put(`/notices/${id}`, data),
  deleteNotice: (id) => axiosInstance.delete(`/notices/${id}`)
};

// Resident API calls
export const residentAPI = {
  getAllResidents: () => axiosInstance.get('/residents')
};

// Status/Health API calls
export const statusAPI = {
  checkHealth: () => axiosInstance.get('/health'),
  checkStatus: () => axiosInstance.get('/status')
};

export default axiosInstance;
