// shared/utils/helpers.js
// Common utility functions

/**
 * Get API base URL based on environment
 */
export function getApiBaseUrl() {
  // Check if we're in React Native environment
  const isReactNative = typeof global !== 'undefined' && !!global.HermesInternal;
  
  if (isReactNative) {
    // For mobile development, use local network IP
    // In production, use your actual API domain
    return process.env.API_URL || 'http://192.168.1.100:5000/api';
  } else {
    // Web environment
    if (process.env.VITE_API_URL) {
      return process.env.VITE_API_URL;
    }
    return import.meta?.env?.VITE_API_URL || 'http://localhost:5000/api';
  }
}

/**
 * Delay function for retries
 */
export async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry logic with exponential backoff
 */
export async function retryAsync(fn, maxRetries = 3) {
  let lastError;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i < maxRetries - 1) {
        await delay(Math.pow(2, i) * 1000); // Exponential backoff
      }
    }
  }
  
  throw lastError;
}

/**
 * Check if error is network error
 */
export function isNetworkError(error) {
  return (
    !error.response && // No response from server
    error.message === 'Network Error'
  );
}

/**
 * Check if error is 401 Unauthorized
 */
export function isUnauthorizedError(error) {
  return error.response?.status === 401;
}

/**
 * Check if error is 404 Not Found
 */
export function isNotFoundError(error) {
  return error.response?.status === 404;
}

/**
 * Format error message from Axios error
 */
export function formatErrorMessage(error) {
  if (!error) return 'Unknown error occurred';
  
  if (error.response?.data?.msg) {
    return error.response.data.msg;
  }
  
  if (error.message) {
    return error.message;
  }
  
  return 'Something went wrong. Please try again.';
}

/**
 * Get token expiration time from JWT
 */
export function getTokenExpiration(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    
    const payload = JSON.parse(jsonPayload);
    return new Date(payload.exp * 1000);
  } catch {
    return null;
  }
}

/**
 * Check if token is expired
 */
export function isTokenExpired(token) {
  const expiration = getTokenExpiration(token);
  if (!expiration) return true;
  return new Date() > expiration;
}

/**
 * Deep clone object
 */
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Merge objects
 */
export function mergeObjects(target, source) {
  return { ...target, ...source };
}

/**
 * Extract error details from API response
 */
export function getErrorDetails(error) {
  const status = error.response?.status;
  const data = error.response?.data;
  
  return {
    status,
    message: data?.msg || error.message,
    errors: data?.errors,
    timestamp: new Date().toISOString(),
  };
}
