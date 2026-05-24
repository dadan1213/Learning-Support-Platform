// shared/services/materials.js
// Materials management service

import { apiClient } from './api.js';
import { API_ENDPOINTS } from '../constants/endpoints.js';

export class MaterialsService {
  /**
   * Get all materials
   */
  static async getAll(params = {}) {
    return await apiClient.get(API_ENDPOINTS.MATERIALS.LIST, { params });
  }

  /**
   * Get single material
   */
  static async getById(id) {
    return await apiClient.get(API_ENDPOINTS.MATERIALS.GET_DETAIL(id));
  }

  /**
   * Create new material
   */
  static async create(data) {
    return await apiClient.post(API_ENDPOINTS.MATERIALS.CREATE, data);
  }

  /**
   * Update material
   */
  static async update(id, data) {
    return await apiClient.put(API_ENDPOINTS.MATERIALS.UPDATE(id), data);
  }

  /**
   * Delete material
   */
  static async delete(id) {
    return await apiClient.delete(API_ENDPOINTS.MATERIALS.DELETE(id));
  }

  /**
   * Search materials
   */
  static async search(query, params = {}) {
    return await apiClient.get(API_ENDPOINTS.MATERIALS.LIST, {
      params: { ...params, search: query },
    });
  }

  /**
   * Get materials by category
   */
  static async getByCategory(category) {
    return await apiClient.get(API_ENDPOINTS.MATERIALS.LIST, {
      params: { category },
    });
  }
}

export default MaterialsService;
