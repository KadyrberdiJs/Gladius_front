// src/api/client.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

// Request interceptor: Attach access token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response interceptor: Handle 401 & Token Refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // If error is 401 and request was not already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refresh');
      
      if (refreshToken) {
        try {
          // Attempt to get a new access token
          const response = await axios.post('http://localhost:8000/user/token/refresh/', { refresh: refreshToken });
          const newAccessToken = response.data.access;
          
          localStorage.setItem('access', newAccessToken);
          
          // Update the failed request with the new token and retry
          originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        } catch (refreshError) {
          // Refresh itself failed means session is totally expired
          localStorage.removeItem('access');
          localStorage.removeItem('refresh');
          return Promise.reject(refreshError);
        }
      } else {
        // No refresh token just reject, allowing app to handle guest state
        localStorage.removeItem('access');
        return Promise.reject(error);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
