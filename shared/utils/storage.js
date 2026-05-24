// shared/utils/storage.js
// Platform-agnostic storage handler (Web & Mobile compatible)

let storageImpl;

// Detect platform
function initStorage() {
  const isWeb = typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  
  if (isWeb) {
    storageImpl = {
      async getItem(key) {
        return localStorage.getItem(key);
      },
      async setItem(key, value) {
        localStorage.setItem(key, value);
      },
      async removeItem(key) {
        localStorage.removeItem(key);
      },
      async clear() {
        localStorage.clear();
      },
      async getAllKeys() {
        return Object.keys(localStorage);
      },
    };
  } else {
    // React Native AsyncStorage
    try {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      storageImpl = AsyncStorage;
    } catch (error) {
      console.warn('AsyncStorage not available, using memory storage');
      storageImpl = createMemoryStorage();
    }
  }
}

// Fallback: In-memory storage
function createMemoryStorage() {
  const store = {};
  
  return {
    async getItem(key) {
      return store[key] || null;
    },
    async setItem(key, value) {
      store[key] = String(value);
    },
    async removeItem(key) {
      delete store[key];
    },
    async clear() {
      Object.keys(store).forEach(key => delete store[key]);
    },
    async getAllKeys() {
      return Object.keys(store);
    },
  };
}

// Public API
export const storage = {
  async init() {
    initStorage();
  },

  async getItem(key) {
    if (!storageImpl) initStorage();
    return storageImpl.getItem(key);
  },

  async setItem(key, value) {
    if (!storageImpl) initStorage();
    return storageImpl.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
  },

  async removeItem(key) {
    if (!storageImpl) initStorage();
    return storageImpl.removeItem(key);
  },

  async getJSON(key) {
    const value = await this.getItem(key);
    return value ? JSON.parse(value) : null;
  },

  async setJSON(key, value) {
    return this.setItem(key, JSON.stringify(value));
  },

  async clear() {
    if (!storageImpl) initStorage();
    return storageImpl.clear();
  },

  async getAllKeys() {
    if (!storageImpl) initStorage();
    return storageImpl.getAllKeys();
  },
};

// Initialize on import
initStorage();
