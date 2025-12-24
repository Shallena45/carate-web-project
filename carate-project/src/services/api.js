// API Service Layer for CARATÉ Backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error?.message || 'Something went wrong');
  }
  
  return data;
};

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem('adminToken');
};

// Helper function to create headers with auth
const getHeaders = (includeAuth = false) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

// ==================== PRODUCTS API ====================

export const productsAPI = {
  // Get all products
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/products`);
    return handleResponse(response);
  },

  // Search/filter products
  search: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.category) params.append('category', filters.category);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.search) params.append('search', filters.search);
    if (filters.featured !== undefined) params.append('featured', filters.featured);
    
    const response = await fetch(`${API_BASE_URL}/products/search?${params}`);
    return handleResponse(response);
  },

  // Get single product by ID
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    return handleResponse(response);
  },

  // Create new product (Admin only)
  create: async (productData) => {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(productData),
    });
    return handleResponse(response);
  },

  // Update product (Admin only)
  update: async (id, productData) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(productData),
    });
    return handleResponse(response);
  },

  // Delete product (Admin only)
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};

// ==================== ORDERS API ====================

export const ordersAPI = {
  // Get all orders (Admin only)
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Get single order by ID
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`);
    return handleResponse(response);
  },

  // Create new order
  create: async (orderData) => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(orderData),
    });
    return handleResponse(response);
  },

  // Update order status (Admin only)
  updateStatus: async (id, status, trackingData = {}) => {
    const body = {};
    if (status) body.status = status;
    if (trackingData.trackingNumber) body.trackingNumber = trackingData.trackingNumber;
    if (trackingData.carrier) body.carrier = trackingData.carrier;
    if (trackingData.estimatedDelivery) body.estimatedDelivery = trackingData.estimatedDelivery;
    if (trackingData.trackingUrl) body.trackingUrl = trackingData.trackingUrl;
    
    const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(body),
    });
    return handleResponse(response);
  },

  // Track order by tracking number
  trackOrder: async (trackingNumber) => {
    const response = await fetch(`${API_BASE_URL}/orders/track/${trackingNumber}`);
    return handleResponse(response);
  },
};

// ==================== INQUIRIES API ====================

export const inquiriesAPI = {
  // Get all inquiries (Admin only)
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/inquiries`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Get single inquiry by ID (Admin only)
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Create new inquiry
  create: async (inquiryData) => {
    const response = await fetch(`${API_BASE_URL}/inquiries`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(inquiryData),
    });
    return handleResponse(response);
  },

  // Delete inquiry (Admin only)
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Update inquiry status (Admin only)
  updateStatus: async (id, statusData) => {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(statusData),
    });
    return handleResponse(response);
  },
};

// ==================== AUTH API ====================

export const authAPI = {
  // Admin login
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(credentials),
    });
    const data = await handleResponse(response);
    
    // Store token in localStorage
    if (data.token) {
      localStorage.setItem('adminToken', data.token);
      localStorage.setItem('adminUser', JSON.stringify(data.admin));
    }
    
    return data;
  },

  // Verify token
  verify: async () => {
    const response = await fetch(`${API_BASE_URL}/auth/verify`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Logout
  logout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  },
};

// ==================== USER API (Customer Auth) ====================

export const userAPI = {
  // Register new user
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    const data = await handleResponse(response);
    
    // Store user token and data
    if (data.token) {
      localStorage.setItem('userToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  // Login user
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(credentials),
    });
    const data = await handleResponse(response);
    
    // Store user token and data
    if (data.token) {
      localStorage.setItem('userToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  // Get user profile
  getProfile: async () => {
    const token = localStorage.getItem('userToken');
    const response = await fetch(`${API_BASE_URL}/users/profile`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Update user profile
  updateProfile: async (userData) => {
    const token = localStorage.getItem('userToken');
    const response = await fetch(`${API_BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(userData),
    });
    const data = await handleResponse(response);
    
    // Update stored user data
    if (data.user) {
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('user');
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('userToken');
  },
};

// ==================== REVIEWS API ====================

export const reviewsAPI = {
  // Get reviews for a product
  getProductReviews: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/reviews/product/${productId}`);
    return handleResponse(response);
  },

  // Create a review
  create: async (reviewData) => {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(reviewData),
    });
    return handleResponse(response);
  },

  // Delete a review
  delete: async (reviewId) => {
    const response = await fetch(`${API_BASE_URL}/reviews/${reviewId}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};

// ==================== CUSTOM REQUESTS API ====================

export const customRequestsAPI = {
  // Get all custom requests (Admin only)
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/custom-requests`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Get single custom request by ID (Admin only)
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/custom-requests/${id}`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Create new custom request
  create: async (requestData) => {
    const response = await fetch(`${API_BASE_URL}/custom-requests`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(requestData),
    });
    return handleResponse(response);
  },

  // Update custom request (Admin only)
  update: async (id, updateData) => {
    const response = await fetch(`${API_BASE_URL}/custom-requests/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(updateData),
    });
    return handleResponse(response);
  },

  // Delete custom request (Admin only)
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/custom-requests/${id}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};

// ==================== HEALTH CHECK ====================

export const healthAPI = {
  check: async () => {
    const response = await fetch(`${API_BASE_URL}/health`);
    return handleResponse(response);
  },
};

export default {
  products: productsAPI,
  orders: ordersAPI,
  inquiries: inquiriesAPI,
  auth: authAPI,
  reviews: reviewsAPI,
  customRequests: customRequestsAPI,
  users: userAPI,
  health: healthAPI,
};
