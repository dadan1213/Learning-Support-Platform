// shared/services/github.js
// GitHub integration service

import { apiClient } from './api.js';
import { API_ENDPOINTS } from '../constants/endpoints.js';

export class GitHubService {
  /**
   * Get GitHub user profile and repositories
   */
  static async getProfile() {
    return await apiClient.get(API_ENDPOINTS.GITHUB.PROFILE);
  }

  /**
   * Get trending repositories
   */
  static async getTrending(language = 'javascript') {
    return await apiClient.get(API_ENDPOINTS.GITHUB.TRENDING(language));
  }

  /**
   * Get repository details
   */
  static async getRepository(owner, name) {
    return await apiClient.get(API_ENDPOINTS.GITHUB.REPOSITORY(owner, name));
  }

  /**
   * Get repository issues
   */
  static async getRepositoryIssues(owner, name) {
    return await apiClient.get(API_ENDPOINTS.GITHUB.ISSUES(owner, name));
  }

  /**
   * Search repositories
   */
  static async searchRepositories(query) {
    return await apiClient.get(API_ENDPOINTS.GITHUB.SEARCH(query));
  }

  /**
   * Get programming languages for trending
   */
  static getPopularLanguages() {
    return [
      'javascript',
      'python',
      'typescript',
      'java',
      'go',
      'rust',
      'kotlin',
      'swift',
      'php',
      'csharp',
    ];
  }
}

export default GitHubService;
