import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // Ensure headers object exists
  if (!config.headers) {
    config.headers = {};
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
};

// Requirements endpoints
export const requirementsAPI = {
  upload: (formData) => api.post('/requirements/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getAll: () => api.get('/requirements'),
  getById: (id) => api.get(`/requirements/${id}`),
  update: (id, data) => api.put(`/requirements/${id}`, data),
  delete: (id) => api.delete(`/requirements/${id}`),
  analyzeCode: (formData) => api.post('/requirements/analyze-code', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

// Test cases endpoints
export const testCasesAPI = {
  generate: (data) => api.post('/testcases/generate', data),
  getAll: () => api.get('/testcases'),
  getById: (id) => api.get(`/testcases/${id}`),
  update: (id, data) => api.put(`/testcases/${id}`, data),
  delete: (id) => api.delete(`/testcases/${id}`),
  getByRequirement: (requirementId) => api.get(`/testcases/requirement/${requirementId}`),
};

// Compliance endpoints
export const complianceAPI = {
  validate: (data) => api.post('/compliance/validate', data),
  saveReport: (data) => api.post('/compliance/report', data),
  getReports: () => api.get('/compliance'),
  getReportById: (id) => api.get(`/compliance/${id}`),
  getStandards: () => api.get('/compliance/standards/list'),
};

// Integration endpoints
export const integrationsAPI = {
  syncJira: (data) => api.post('/integrations/jira/sync', data),
  syncPolarion: (data) => api.post('/integrations/polarion/sync', data),
  syncAzure: (data) => api.post('/integrations/azure/sync', data),
  getStatus: (testCaseId) => api.get(`/integrations/status/${testCaseId}`),
};

export default api;
