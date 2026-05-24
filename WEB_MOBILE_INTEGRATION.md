# 📱 Web-Mobile Integration Guide

## Overview

Integrasi antara Web (React + Vite) dan Mobile (React Native + Expo) applications yang share backend API yang sama.

```
┌─────────────────────────────────────────────────────────┐
│                   Backend Server (Node.js)              │
│              MongoDB + Express.js API                   │
│        /api/auth, /api/materials, /api/github           │
└──────────────────┬────────────────────────────────────┘
                   │
       ┌───────────┼───────────┐
       │           │           │
       ▼           ▼           ▼
   ┌────────┐  ┌──────────┐  ┌──────────┐
   │  Web   │  │ Mobile   │  │ Desktop  │
   │ React  │  │ React    │  │ Electron │
   │ Vite   │  │ Native   │  │ (Future) │
   └────────┘  └──────────┘  └──────────┘
```

---

## 🎯 Integration Strategy

### 1. **Shared Backend API**

Kedua aplikasi menggunakan API endpoint yang sama:

```
Backend: http://localhost:5000/api

Endpoints:
├── /auth
│   ├── POST /register
│   ├── POST /login
│   └── POST /github/callback
├── /materials
│   ├── GET / (list all)
│   ├── POST / (create)
│   ├── GET /:id (detail)
│   ├── PUT /:id (update)
│   └── DELETE /:id (delete)
└── /github
    ├── GET /profile
    ├── GET /trending/:language
    └── GET /repo/:owner/:name
```

---

### 2. **Shared Services Layer**

Buat shared API client services yang bisa digunakan di web dan mobile:

```
shared/
├── services/
│   ├── api.js          # Base API client
│   ├── auth.js         # Auth service
│   ├── materials.js    # Materials service
│   └── github.js       # GitHub service
├── utils/
│   ├── storage.js      # Local storage handler
│   ├── validators.js   # Input validators
│   └── helpers.js      # Utility functions
├── constants/
│   ├── api-endpoints.js
│   ├── errors.js
│   └── app-config.js
└── types/
    ├── user.ts
    ├── material.ts
    └── github.ts
```

---

### 3. **Authentication Flow (Unified)**

#### Web Flow
```
Login Page → Enter Credentials → API /auth/login → JWT Token → LocalStorage → Axios Interceptor → API Requests
```

#### Mobile Flow
```
Login Screen → Enter Credentials → API /auth/login → JWT Token → AsyncStorage → Axios Interceptor → API Requests
```

#### GitHub OAuth Flow (Both)
```
Login → GitHub OAuth URL → Browser/WebView → Callback → /auth/github/callback → JWT Token → Storage
```

---

### 4. **Storage Abstraction**

**Web**: Uses `localStorage`
**Mobile**: Uses `@react-native-async-storage/async-storage`

Create abstraction layer:

```javascript
// shared/services/storage.js
const isWeb = typeof window !== 'undefined';

export const storage = {
  async getItem(key) {
    if (isWeb) {
      return localStorage.getItem(key);
    } else {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      return await AsyncStorage.getItem(key);
    }
  },
  
  async setItem(key, value) {
    if (isWeb) {
      localStorage.setItem(key, value);
    } else {
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem(key, value);
    }
  }
};
```

---

## 📋 Implementation Checklist

### Phase 1: Align Data Models
- [ ] Create shared TypeScript interfaces for User, Material, GitHub data
- [ ] Ensure database schema matches across all platforms
- [ ] Document API response formats

### Phase 2: Create Shared Services
- [ ] Setup shared services folder
- [ ] Create base API client with Axios
- [ ] Implement storage abstraction layer
- [ ] Create auth service
- [ ] Create materials service
- [ ] Create GitHub service

### Phase 3: Update Web App
- [ ] Replace api.js with shared service
- [ ] Update all API calls to use shared services
- [ ] Test authentication flow
- [ ] Test material CRUD operations

### Phase 4: Update Mobile App
- [ ] Replace api.js with shared service
- [ ] Update all API calls to use shared services
- [ ] Test authentication flow
- [ ] Test material CRUD operations
- [ ] Test GitHub OAuth integration

### Phase 5: Environment Configuration
- [ ] Setup environment variables for both apps
- [ ] Create API_URL config that works for both
- [ ] Handle development vs production URLs

### Phase 6: Testing & Synchronization
- [ ] Test login on web, then switch to mobile (same account)
- [ ] Test creating material on web, viewing on mobile
- [ ] Test GitHub integration on both
- [ ] Test offline capabilities (mobile)

---

## 🔧 File Structure

### Current Structure
```
learning-support-platform/
├── server/          ✓ Backend API
├── web/             ✓ React + Vite
├── mobile/          ✓ React Native + Expo
```

### Recommended: Add Shared Folder
```
learning-support-platform/
├── server/
├── web/
├── mobile/
└── shared/          🆕 Shared code & services
    ├── services/
    │   ├── api.js
    │   ├── auth.js
    │   ├── materials.js
    │   └── github.js
    ├── utils/
    │   ├── storage.js
    │   ├── validators.js
    │   └── helpers.js
    ├── constants/
    │   ├── endpoints.js
    │   └── config.js
    ├── types/
    └── package.json
```

---

## 🔐 Environment Variables

### Web (.env.local)
```env
VITE_API_URL=http://localhost:5000/api
VITE_GITHUB_CLIENT_ID=your_github_client_id
VITE_APP_NAME=Learning Support Platform
```

### Mobile (app.json / .env)
```json
{
  "expo": {
    "extra": {
      "API_URL": "http://192.168.1.100:5000/api",
      "GITHUB_CLIENT_ID": "your_github_client_id",
      "APP_NAME": "Learning Support Platform"
    }
  }
}
```

### Server (.env)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/learning-platform
JWT_SECRET=your_secret_key
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

---

## 📱 API Integration Points

### Authentication
```javascript
// Both Web & Mobile
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "token": "jwt_token_here",
  "name": "User Name"
}
```

### Materials CRUD
```javascript
// Both Web & Mobile
GET /api/materials                  // Get all
POST /api/materials                 // Create
GET /api/materials/:id              // Get detail
PUT /api/materials/:id              // Update
DELETE /api/materials/:id           // Delete
```

### GitHub Integration
```javascript
// Both Web & Mobile
POST /api/auth/github/callback      // OAuth callback
GET /api/auth/github/profile        // Get profile
GET /api/auth/github/trending/:lang // Trending repos
GET /api/auth/github/repo/:o/:r     // Repo detail
```

---

## 🚀 Synchronization Strategy

### Real-time Sync (Optional)
```javascript
// Using WebSocket or Socket.io for live updates
socket.on('material:created', (material) => {
  // Update UI on both web and mobile
});

socket.on('material:updated', (material) => {
  // Sync data
});
```

### Offline Support (Mobile)
```javascript
// Cache data locally using AsyncStorage
// Sync when connection restored
// Queue operations while offline
```

---

## 🔄 Data Consistency

### Conflict Resolution
```javascript
// When same user on web & mobile updates material:
1. Last-write-wins strategy
2. Version control (add updatedAt timestamp)
3. Server-side merge logic
```

### Cache Strategy
```javascript
// Web: Memory cache + localStorage
// Mobile: Memory cache + AsyncStorage
// Server: MongoDB as source of truth
```

---

## 🧪 Testing Strategy

### Unit Tests
```bash
# Shared services
npm test -- shared/services

# Web components
npm test -- web/src/components

# Mobile components
npm test -- mobile/screens
```

### Integration Tests
```bash
# Test API calls on web
npm test -- web/src/services

# Test API calls on mobile
npm test -- mobile/services
```

### E2E Tests
```bash
# Test full flow on web
npm run test:e2e

# Test full flow on mobile
detox test
```

---

## 🔒 Security Considerations

1. **JWT Token Management**
   - Store in secure storage (both platforms)
   - Include in Authorization header
   - Refresh token when expired

2. **API Security**
   - Use HTTPS in production
   - Validate all inputs on server
   - Rate limiting on API

3. **OAuth Security**
   - Store GitHub token securely
   - Use state parameter in OAuth flow
   - Never expose secrets in client code

---

## 📊 Deployment

### Development
```bash
# Terminal 1: Backend
cd server && npm run dev

# Terminal 2: Frontend Web
cd web && npm run dev

# Terminal 3: Mobile
cd mobile && npm start
```

### Production
```
Web:    Deployed to Vercel/Netlify
Mobile: Built with EAS, published to stores
Server: Deployed to Heroku/Railway
```

---

## 🎯 Benefits of Integration

✅ **Code Reuse**: Share services, utilities, and logic
✅ **Consistency**: Same API, same data structure
✅ **Maintenance**: Fix once, works everywhere
✅ **Scalability**: Easy to add more platforms
✅ **User Experience**: Seamless sync across devices

---

## 📚 Next Steps

1. **Create shared services folder**
2. **Extract common logic from web/mobile**
3. **Create shared API client**
4. **Update web app to use shared services**
5. **Update mobile app to use shared services**
6. **Test cross-platform synchronization**
7. **Add real-time sync (optional)**
8. **Implement offline support (mobile)**

---

## 🔗 Reference

See detailed implementation guides:
- `SHARED_SERVICES_SETUP.md` - How to setup shared services
- `MOBILE_WEB_SYNC.md` - Synchronization details
- `API_INTEGRATION.md` - API integration guide
