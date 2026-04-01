import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (credentials) => api.post('/auth/token', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const invoiceService = {
  uploadInvoice: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/invoices/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getInvoices: () => api.get('/invoices'),
  getInvoice: (id) => api.get(`/invoices/${id}`),
};

export const exportService = {
  exportCSV: (invoiceIds) => {
    const params = invoiceIds ? `?invoice_ids=${invoiceIds.join(',')}` : '';
    return api.get(`/export/csv${params}`, { responseType: 'blob' });
  },
  exportToGoogleSheets: (spreadsheetId, invoiceIds) => {
    const params = invoiceIds ? `?invoice_ids=${invoiceIds.join(',')}` : '';
    return api.post(`/export/google-sheets${params}`, { spreadsheet_id: spreadsheetId });
  },
};

export default api;