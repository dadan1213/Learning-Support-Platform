// shared/services/api.js
// Base API client that works on both web and mobile

import axios from 'axios';
import { storage } from '../utils/storage.js';
import { STORAGE_KEYS, AXIOS_CONFIG } from '../constants/endpoints.js';
import { getApiBaseUrl, isUnauthorizedError, formatErrorMessage } from '../utils/helpers.js';

class APIClient {
  constructor() {
    this.baseURL = getApiBaseUrl();
    this.instance = null;
    this.initInterceptors();
  }

  /**
   * Initialize axios instance with interceptors
   */
  initInterceptors() {
    this.instance = axios.create({
      baseURL: this.baseURL,
      timeout: AXIOS_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor - add token
    this.instance.interceptors.request.use(
      async (config) => {
        try {
          const token = await storage.getItem(STORAGE_KEYS.TOKEN);
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        } catch (error) {
          console.warn('Failed to get token from storage', error);
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor - handle errors
    this.instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        // If 401, clear token and redirect to login
        if (isUnauthorizedError(error)) {
          await storage.removeItem(STORAGE_KEYS.TOKEN);
          await storage.removeItem(STORAGE_KEYS.USER);
          
          // Emit logout event (to be handled by app)
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('auth:logout'));
          }
        }

        return Promise.reject(error);
      }
    );
  }

  /**
   * GET request
   */
  async get(url, config = {}) {
    try {
      const response = await this.instance.get(url, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * POST request
   */
  async post(url, data = {}, config = {}) {
    try {
      const response = await this.instance.post(url, data, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * PUT request
   */
  async put(url, data = {}, config = {}) {
    try {
      const response = await this.instance.put(url, data, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * PATCH request
   */
  async patch(url, data = {}, config = {}) {
    try {
      const response = await this.instance.patch(url, data, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * DELETE request
   */
  async delete(url, config = {}) {
    try {
      const response = await this.instance.delete(url, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Handle API errors
   */
  handleError(error) {
    const enhancedError = new Error(formatErrorMessage(error));
    enhancedError.status = error.response?.status;
    enhancedError.response = error.response?.data;
    enhancedError.isNetworkError = !error.response;
    return enhancedError;
  }

  /**
   * Set base URL (for testing or dynamic changes)
   */
  setBaseURL(url) {
    this.baseURL = url;
    this.instance.defaults.baseURL = url;
  }

  /**
   * Get current base URL
   */
  getBaseURL() {
    return this.baseURL;
  }

  /**
   * Set authorization token
   */
  async setToken(token) {
    if (token) {
      await storage.setItem(STORAGE_KEYS.TOKEN, token);
      this.instance.defaults.headers.Authorization = `Bearer ${token}`;
    } else {
      await storage.removeItem(STORAGE_KEYS.TOKEN);
      delete this.instance.defaults.headers.Authorization;
    }
  }

  /**
   * Get authorization token
   */
  async getToken() {
    return await storage.getItem(STORAGE_KEYS.TOKEN);
  }

  /**
   * Clear all data
   */
  async clearAll() {
    await storage.clear();
    delete this.instance.defaults.headers.Authorization;
  }
}

// Export singleton instance
export const apiClient = new APIClient();

export default apiClient;
