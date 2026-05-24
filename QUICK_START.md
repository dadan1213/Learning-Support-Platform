# ⚡ Quick Start: GitHub Integration (5 Menit Setup)

## **Step 1: Create GitHub OAuth App** (2 menit)
1. Go to: https://github.com/settings/developers
2. Click **New OAuth App**
3. Fill form:
   - **App name**: Learning Support Platform
   - **Homepage URL**: http://localhost:5173
   - **Callback URL**: http://localhost:5173/auth/github/callback
4. Copy **Client ID** dan **Client Secret**

## **Step 2: Setup Environment Variables** (1 menit)

**`server/.env`**:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/learning-platform
JWT_SECRET=super_secret_key_123
GITHUB_CLIENT_ID=your_client_id_here
GITHUB_CLIENT_SECRET=your_client_secret_here
```

**`web/.env.local`**:
```
VITE_GITHUB_CLIENT_ID=your_client_id_here
```

## **Step 3: Install & Run** (2 menit)

```bash
# Terminal 1: Start MongoDB
mongod

# Terminal 2: Backend
cd server
npm install axios
npm run dev
# Expected: 🚀 Server on port 5000

# Terminal 3: Frontend  
cd web
npm run dev
# Expected: http://localhost:5173
```

## **Step 4: Update Login Page**

Edit `web/src/pages/Login.jsx`:
```jsx
import GitHubLoginButton from '../components/GitHubLoginButton';

// Add this di JSX:
<GitHubLoginButton />
```

## **Step 5: Add Route to App**

Edit `web/src/App.jsx`:
```jsx
import GitHubCallback from './pages/GitHubCallback';

// Di Routes add:
<Route path="/auth/github/callback" element={<GitHubCallback />} />
```

## **✅ Done!**

Click "Login dengan GitHub" on login page → Test it out! 🎉

---

## **Next: Add GitHub Features**

### View GitHub Profile
Add route to App.jsx:
```jsx
<Route path="/profile/github" element={<GitHubProfile />} />
```

### View Trending Repos for Learning
Add route to App.jsx:
```jsx
<Route path="/trending" element={<TrendingRepositories />} />
```

---

**For more info, see: GITHUB_INTEGRATION_SETUP.md or IMPLEMENTATION_CHECKLIST.md**
