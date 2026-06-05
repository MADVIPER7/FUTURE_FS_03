const BASE_URL = 'http://localhost:5000/api';

// Create pure helper functions instead of importing Axios if we want, but since Axios is installed:
import axios from 'axios';

const api = axios.create({
  baseURL: BASE_URL,
});

// Request interceptor to add authorization header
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

export default api;
