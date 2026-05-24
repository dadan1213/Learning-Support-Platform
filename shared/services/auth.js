// shared/services/auth.js
// Authentication service

import { apiClient } from './api.js';
import { storage } from '../utils/storage.js';
import { STORAGE_KEYS, API_ENDPOINTS } from '../constants/endpoints.js';

export class AuthService {
  /**
   * Register new user
   */
  static async register(name, email, password) {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, {
      name,
      email,
      password,
    });

    return response;
  }

  /**
   * Login user
   */
  static async login(email, password) {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, {
      email,
      password,
    });

    if (response.token) {
      // Save token and user data
      await apiClient.setToken(response.token);
      await storage.setJSON(STORAGE_KEYS.USER, {
        name: response.name,
        email,
      });
    }

    return response;
  }

  /**
   * GitHub OAuth callback
   */
  static async githubCallback(code) {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.GITHUB_CALLBACK, {
      code,
    });

    if (response.token) {
      await apiClient.setToken(response.token);
      await storage.setJSON(STORAGE_KEYS.USER, {
        name: response.name,
      });
    }

    return response;
  }

  /**
   * Logout user
   */
  static async logout() {
    await apiClient.clearAll();
    await storage.removeItem(STORAGE_KEYS.USER);
  }

  /**
   * Get current user
   */
  static async getCurrentUser() {
    return await storage.getJSON(STORAGE_KEYS.USER);
  }

  /**
   * Check if user is authenticated
   */
  static async isAuthenticated() {
    const token = await apiClient.getToken();
    return !!token;
  }

  /**
   * Get current token
   */
  static async getToken() {
    return await apiClient.getToken();
  }
}

export default AuthService;
