import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
  timeout: 30000, // 30 second timeout
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add request interceptor for debugging
API.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
API.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.response?.data, error.message);
    return Promise.reject(error);
  }
);

export const signup = (data) => API.post("/auth/signup", data);
export const login = (data) => API.post("/auth/login", data);

export const createReport = (data, token) =>
  API.post("/reports", data, { headers: { Authorization: `Bearer ${token}` } });

export const getMyReports = (token) =>
  API.get("/reports/mine", { headers: { Authorization: `Bearer ${token}` } });

export const getAllReports = (token) =>
  API.get("/reports", { headers: { Authorization: `Bearer ${token}` } });

export const getOverdueReports = (token) =>
  API.get("/reports/overdue", { headers: { Authorization: `Bearer ${token}` } });

export const getWarningReports = (token) =>
  API.get("/reports/warnings", { headers: { Authorization: `Bearer ${token}` } });

export const updateReportStatus = (id, status, token) =>
  API.patch(`/reports/${id}/status`, { status }, { headers: { Authorization: `Bearer ${token}` } });