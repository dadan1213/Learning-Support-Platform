// shared/utils/validators.js
// Input validation utilities

export const validators = {
  /**
   * Validate email format
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate password strength
   * Requirements: min 6 chars, at least 1 letter, 1 number
   */
  isStrongPassword(password) {
    if (password.length < 6) return false;
    return /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
  },

  /**
   * Validate name (min 2 chars, only letters and spaces)
   */
  isValidName(name) {
    return name.length >= 2 && /^[a-zA-Z\s]+$/.test(name);
  },

  /**
   * Validate URL format
   */
  isValidUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Validate GitHub username (3-39 chars, alphanumeric and hyphens)
   */
  isValidGitHubUsername(username) {
    const githubRegex = /^[a-zA-Z0-9-]{3,39}$/;
    return githubRegex.test(username);
  },

  /**
   * Validate JWT token format
   */
  isValidToken(token) {
    if (!token || typeof token !== 'string') return false;
    const parts = token.split('.');
    return parts.length === 3;
  },

  /**
   * Validate MongoDB ObjectId
   */
  isValidObjectId(id) {
    return /^[0-9a-fA-F]{24}$/.test(id);
  },

  /**
   * Validate non-empty string
   */
  isNonEmptyString(str) {
    return typeof str === 'string' && str.trim().length > 0;
  },

  /**
   * Validate required fields
   */
  validateRequired(obj, fields) {
    const errors = {};
    fields.forEach(field => {
      if (!obj[field] || (typeof obj[field] === 'string' && !obj[field].trim())) {
        errors[field] = `${field} is required`;
      }
    });
    return Object.keys(errors).length === 0 ? null : errors;
  },
};
