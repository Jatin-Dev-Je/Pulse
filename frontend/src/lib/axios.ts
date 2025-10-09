import axios from 'axios';
import { parseTokensFromStorage } from './auth';

// Create axios instance with default config
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for authentication
api.interceptors.request.use(
  (config) => {
    // Get token from storage
    const tokens = parseTokensFromStorage();
    
    // If token exists, add it to the headers
    if (tokens?.token) {
      config.headers.Authorization = `Bearer ${tokens.token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    // Handle specific error codes
    if (error.response) {
      // Token expired (401)
      if (error.response.status === 401 && !error.config._retry) {
        error.config._retry = true;
        
        // TODO: Add refresh token logic here when backend supports it
        
        // For now just return the error
        return Promise.reject(error);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
