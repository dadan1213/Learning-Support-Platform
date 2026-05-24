// shared/constants/endpoints.js
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    GITHUB_CALLBACK: '/auth/github/callback',
  },

  // Materials endpoints
  MATERIALS: {
    LIST: '/materials',
    CREATE: '/materials',
    GET_DETAIL: (id) => `/materials/${id}`,
    UPDATE: (id) => `/materials/${id}`,
    DELETE: (id) => `/materials/${id}`,
  },

  // GitHub endpoints
  GITHUB: {
    PROFILE: '/auth/github/profile',
    TRENDING: (language) => `/auth/github/trending/${language}`,
    REPOSITORY: (owner, name) => `/auth/github/repo/${owner}/${name}`,
    ISSUES: (owner, name) => `/auth/github/repo/${owner}/${name}/issues`,
    SEARCH: (query) => `/auth/github/search/${query}`,
  },
};

// Axios configuration constants
export const AXIOS_CONFIG = {
  TIMEOUT: 30000, // 30 seconds
  RETRY_LIMIT: 3,
  RETRY_DELAY: 1000,
};

// Storage keys
export const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER: 'user_data',
  REFRESH_TOKEN: 'refresh_token',
  USER_PREFERENCES: 'user_preferences',
  OFFLINE_QUEUE: 'offline_queue',
};

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection error. Please check your internet.',
  AUTH_FAILED: 'Authentication failed. Please login again.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  NOT_FOUND: 'Resource not found.',
};

// API Status
export const API_STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};
