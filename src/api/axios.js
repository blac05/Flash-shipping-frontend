import axios from 'axios';

// Create a centralized Axios instance configured for the Flash Shipping network
const API = axios.create({
  // Dynamically points to your local machine during development, or your deployed live server in production
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000, // Kill request if server takes longer than 10 seconds (prevents UI hanging)
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true // Crucial for handling secure cookies and session tokens cross-origin
});

// Request Interceptor: Automatically injects your JWT token into every outbound request header
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('flash_auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;