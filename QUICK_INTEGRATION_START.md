# ⚡ Web-Mobile Integration Quick Start

## 5-Minute Setup

### Step 1: Shared Services Folder (Already Created ✓)

```
shared/
├── services/
│   ├── api.js              ✓ Base API client
│   ├── auth.js             ✓ Authentication
│   ├── materials.js        ✓ Materials CRUD
│   └── github.js           ✓ GitHub integration
├── utils/
│   ├── storage.js          ✓ Platform-agnostic storage
│   ├── validators.js       ✓ Input validation
│   └── helpers.js          ✓ Utility functions
├── constants/
│   └── endpoints.js        ✓ API endpoints
└── index.js                ✓ Main exports
```

---

### Step 2: Update Web App

#### 2.1 Update web/src/services/api.js

```javascript
// web/src/services/api.js (REPLACE ENTIRE FILE)
import {
  apiClient,
  AuthService,
  MaterialsService,
  GitHubService,
} from '../../../shared/index.js';

export default apiClient;
export { AuthService, MaterialsService, GitHubService };
```

#### 2.2 Update Login Page

```javascript
// web/src/pages/Login.jsx (ADD this import)
import { AuthService } from '../services/api';

// In login handler, replace API call with:
const response = await AuthService.login(email, password);
```

#### 2.3 Update Home/Materials Page

```javascript
// web/src/pages/Home.jsx (ADD this import)
import { MaterialsService } from '../services/api';

// In useEffect:
const data = await MaterialsService.getAll();
```

#### 2.4 Update Environment

```env
# web/.env.local
VITE_API_URL=http://localhost:5000/api
VITE_GITHUB_CLIENT_ID=your_github_client_id
```

---

### Step 3: Update Mobile App

#### 3.1 Create mobile/services/api.js

```javascript
// mobile/services/api.js (NEW FILE)
import { 
  apiClient, 
  AuthService, 
  MaterialsService, 
  GitHubService 
} from '../../shared/index.js';

export { 
  apiClient, 
  AuthService, 
  MaterialsService, 
  GitHubService 
};
export default apiClient;
```

#### 3.2 Update Login Screen

```javascript
// mobile/screens/LoginScreen.js (ADD import and update handler)
import { AuthService } from '../services/api';

// In login handler:
const response = await AuthService.login(email, password);
```

#### 3.3 Update Home Screen

```javascript
// mobile/screens/HomeScreen.js (ADD import and update effect)
import { MaterialsService } from '../services/api';

// In useEffect:
const data = await MaterialsService.getAll();
```

#### 3.4 Update Environment

```json
// mobile/app.json (ADD to expo.extra)
{
  "expo": {
    "extra": {
      "API_URL": "http://192.168.1.100:5000/api",
      "GITHUB_CLIENT_ID": "your_github_client_id"
    }
  }
}
```

---

## Testing the Integration

### Test 1: Start All Services

```bash
# Terminal 1: MongoDB
mongod

# Terminal 2: Backend
cd server
npm run dev
# Expected: 🚀 Server on port 5000

# Terminal 3: Web
cd web
npm run dev
# Expected: http://localhost:5173

# Terminal 4: Mobile
cd mobile
npm start
```

### Test 2: Web App

1. Open http://localhost:5173
2. Click Login
3. Enter credentials: murid@lsp.com / murid123
4. Should see materials list
5. Test creating material
6. Check browser console - no errors ✓

### Test 3: Mobile App

1. Run mobile app on Android/iOS
2. Login with same credentials
3. Should see same materials as web
4. Create material on mobile
5. Switch to web - material should appear
6. Success ✓

### Test 4: API Calls

Check Network tab:
- Web: `http://localhost:5000/api/materials`
- Mobile: `http://192.168.1.100:5000/api/materials` (replace with your IP)

---

## Verification Checklist

- [ ] Shared services folder created
- [ ] Web app imports from shared services
- [ ] Mobile app imports from shared services
- [ ] Both can login successfully
- [ ] Both can fetch materials
- [ ] Both use same API endpoints
- [ ] Authentication tokens work on both
- [ ] Error handling works
- [ ] GitHub OAuth works (if configured)

---

## Architecture Diagram

```
┌──────────────────────────────────────────┐
│         Backend API (Express.js)         │
│    MongoDB + JWT + GitHub OAuth          │
│    http://localhost:5000/api             │
└───────────┬────────────────────────────┘
            │
    ┌───────┴────────┐
    │                │
    ▼                ▼
┌────────────┐   ┌──────────────┐
│  Web App   │   │  Mobile App  │
│ React+Vite │   │React Native  │
│            │   │              │
│ Uses:      │   │ Uses:        │
│ Shared     │   │ Shared       │
│ Services   │   │ Services     │
│ Axios      │   │ Axios        │
│ localStorage   │ AsyncStorage │
└────────────┘   └──────────────┘
```

---

## File Changes Summary

### New Files Created
- ✓ `shared/` folder with all services
- ✓ `WEB_MOBILE_INTEGRATION.md`
- ✓ `WEB_INTEGRATION.md`
- ✓ `MOBILE_INTEGRATION.md`

### Files to Modify

**Web App** (small changes):
- [ ] `web/src/services/api.js` - import from shared
- [ ] `web/src/pages/Login.jsx` - use AuthService
- [ ] `web/src/pages/Home.jsx` - use MaterialsService
- [ ] `web/.env.local` - setup API_URL

**Mobile App** (small changes):
- [ ] `mobile/services/api.js` - import from shared (NEW FILE)
- [ ] `mobile/screens/LoginScreen.js` - use AuthService
- [ ] `mobile/screens/HomeScreen.js` - use MaterialsService
- [ ] `mobile/app.json` - setup API_URL

---

## Common Issues & Solutions

**Issue**: "Cannot find module 'shared'"
**Solution**: Ensure relative path is correct: `../../../shared/index.js`

**Issue**: Mobile API calls timeout
**Solution**: Use correct IP: `http://192.168.1.100:5000/api` (not localhost)

**Issue**: Token not working
**Solution**: Check `.env` files have correct API_URL

**Issue**: AsyncStorage not working in mobile
**Solution**: Ensure `@react-native-async-storage/async-storage` is installed

---

## Next Steps

1. **Implement** changes from "Files to Modify" section
2. **Test** each component individually
3. **Debug** any issues using DevTools
4. **Add** offline support (mobile, optional)
5. **Optimize** performance if needed
6. **Deploy** when ready

---

## Performance Tips

1. **Cache data** in localStorage (web) / AsyncStorage (mobile)
2. **Debounce** API calls in search/filter
3. **Pagination** for material lists
4. **Lazy loading** for images
5. **Service workers** for offline (web, optional)

---

**Total Implementation Time**: ~30-45 minutes
**Difficulty Level**: Easy to Medium
**Dependencies**: Axios (already installed in both)

---

See detailed guides:
- `WEB_INTEGRATION.md` - Detailed web setup
- `MOBILE_INTEGRATION.md` - Detailed mobile setup
- `WEB_MOBILE_INTEGRATION.md` - Architecture & synchronization
