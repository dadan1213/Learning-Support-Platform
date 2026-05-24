// shared/index.js
// Main entry point for shared services

// Services
export { apiClient, default as APIClient } from './services/api.js';
export { AuthService, default as AuthService } from './services/auth.js';
export { MaterialsService, default as MaterialsService } from './services/materials.js';
export { GitHubService, default as GitHubService } from './services/github.js';

// Utils
export { storage } from './utils/storage.js';
export { validators } from './utils/validators.js';
export * from './utils/helpers.js';

// Constants
export { API_ENDPOINTS, AXIOS_CONFIG, STORAGE_KEYS, ERROR_MESSAGES, API_STATUS } from './constants/endpoints.js';
