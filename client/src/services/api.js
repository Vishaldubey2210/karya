import axios from 'axios';

const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim();
const isLocalhostUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawApiUrl);
const API_BASE_URL = (
  import.meta.env.PROD && (!rawApiUrl || isLocalhostUrl)
    ? ''
    : rawApiUrl || 'http://localhost:5001'
).replace(/\/$/, '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  console.info(`[API] ${String(config.method || 'GET').toUpperCase()} ${config.baseURL || ''}${config.url}`);
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    console.info(`[API OK] ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    const status = error.response?.status || 'NETWORK_ERR';
    const msg = error.response?.data?.message || error.message;
    console.error(`[API ERR] ${status} ${error.config?.url || ''}: ${msg}`, error.response?.data || '');
    return Promise.reject(error);
  }
);

const getAdminHeaders = (credential) => {
  if (!credential) return {};
  if (credential.split('.').length === 3) {
    return { Authorization: `Bearer ${credential}` };
  }
  return { 'x-api-key': credential };
};

export const submitContactForm = async (payload) => {
  const response = await apiClient.post('/api/contact', payload);
  return response.data;
};

export const checkApiHealth = async () => {
  const response = await apiClient.get('/api/health');
  return response.data;
};

export const fetchProducts = async ({ category, search, sort, page = 1, limit = 12, includeInactive } = {}) => {
  const params = { page, limit };
  if (category && category !== 'All') params.category = category;
  if (search) params.search = search;
  if (sort) params.sort = sort;
  if (includeInactive) params.includeInactive = 'true';
  const response = await apiClient.get('/api/products', { params });
  return response.data;
};

export const fetchProductBySlug = async (slug) => {
  const response = await apiClient.get(`/api/products/${encodeURIComponent(slug)}`);
  return response.data;
};

export const fetchCategories = async () => {
  const response = await apiClient.get('/api/categories');
  return response.data;
};

export const fetchMediaGallery = async () => {
  const response = await apiClient.get('/api/media');
  return response.data;
};

export const uploadMediaToCloudinary = async (file, adminCredential) => {
  const formData = new FormData();
  formData.append('image', file);
  const response = await apiClient.post('/api/media/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      ...getAdminHeaders(adminCredential),
    },
  });
  return response.data;
};

export const adminLoginRequest = async (email, password) => {
  const response = await apiClient.post('/api/admin/login', { email, password });
  return response.data;
};

export const fetchAdminDemoConfig = async () => {
  const response = await apiClient.get('/api/admin/demo-config');
  return response.data;
};

export const adminDemoLoginRequest = async () => {
  const response = await apiClient.post('/api/admin/demo-login');
  return response.data;
};

export const notifyAdminPortalOpen = async (hasSession = false) => {
  const response = await apiClient.post('/api/admin/portal-open', { hasSession });
  return response.data;
};

export const adminVerifyKeyRequest = async (adminCredential) => {
  const response = await apiClient.post(
    '/api/admin/verify-key',
    {},
    { headers: getAdminHeaders(adminCredential) }
  );
  return response.data;
};

export const adminLogoutRequest = async () => {
  const response = await apiClient.post('/api/admin/logout');
  return response.data;
};

export const fetchAdminDashboard = async (adminCredential) => {
  const response = await apiClient.get('/api/admin/dashboard', {
    headers: getAdminHeaders(adminCredential),
  });
  return response.data;
};

export const migrateCloudinaryAssets = async (adminCredential) => {
  const response = await apiClient.post(
    '/api/admin/migrate-cloudinary',
    {},
    { headers: getAdminHeaders(adminCredential) }
  );
  return response.data;
};

export const createProduct = async (formData, adminCredential) => {
  const response = await apiClient.post('/api/admin/products', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      ...getAdminHeaders(adminCredential),
    },
  });
  return response.data;
};

export const updateAdminProduct = async (id, formData, adminCredential) => {
  const response = await apiClient.put(`/api/admin/products/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      ...getAdminHeaders(adminCredential),
    },
  });
  return response.data;
};

export const deleteProduct = async (id, adminCredential) => {
  const response = await apiClient.delete(`/api/admin/products/${id}`, {
    headers: getAdminHeaders(adminCredential),
  });
  return response.data;
};

export const placeOrder = async (orderPayload) => {
  const response = await apiClient.post('/api/orders', orderPayload);
  return response.data;
};

export const fetchOrders = async (adminCredential) => {
  const response = await apiClient.get('/api/orders', {
    headers: getAdminHeaders(adminCredential),
  });
  return response.data;
};

export const fetchContacts = async (adminCredential) => {
  const response = await apiClient.get('/api/admin/inquiries', {
    headers: getAdminHeaders(adminCredential),
  });
  return response.data;
};

export const updateInquiryStatus = async (id, status, adminCredential) => {
  const response = await apiClient.patch(
    `/api/admin/inquiries/${id}`,
    { status },
    { headers: getAdminHeaders(adminCredential) }
  );
  return response.data;
};

export const signupUser = async (payload) => {
  const response = await apiClient.post('/api/auth/signup', payload);
  return response.data;
};

export const verifySignupOtp = async (payload) => {
  const response = await apiClient.post('/api/auth/verify-signup', payload);
  return response.data;
};

export const resendSignupOtp = async (email) => {
  const response = await apiClient.post('/api/auth/resend-signup-otp', { email });
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await apiClient.post('/api/auth/login', payload);
  return response.data;
};

export const demoCustomerLogin = async () => {
  const response = await apiClient.post('/api/auth/demo-login');
  return response.data;
};

export const forgotPasswordRequest = async (email) => {
  const response = await apiClient.post('/api/auth/forgot-password', { email });
  return response.data;
};

export const resetPasswordConfirm = async (payload) => {
  const response = await apiClient.post('/api/auth/reset-password', payload);
  return response.data;
};

export default apiClient;
