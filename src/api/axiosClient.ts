import axios from 'axios';

const API_ENV = process.env.REACT_APP_ENV;
const API_URL = process.env.REACT_APP_API_URL;

// Safety check: dev → JSON server, prod → Firebase
const resolvedBaseURL =
  API_ENV === 'dev'
    ? API_URL || 'http://localhost:3001'
    : API_URL || 'https://your-firebase-url';

const axiosClient = axios.create({
  baseURL: resolvedBaseURL,
  timeout: 10000,
});

// Request Interceptor (future JWT support)
axiosClient.interceptors.request.use(
  (config) => {
    // If you store token later:
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      `%c⚠️ API Error (${API_ENV}) →`,
      'color: red; font-weight: bold;',
      error?.response || error?.message
    );

    if (error?.response?.status === 401) {
      // auto-logout logic (optional)
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
