# 🔧 GitHub Integration - Implementation Checklist & Advanced Guide

## **FASE 1: Setup Dasar OAuth (PRIORITY: HIGH)**

### Backend Setup
- [ ] Buat GitHub OAuth Application di https://github.com/settings/developers
  - [ ] Copy Client ID & Secret
  - [ ] Set Authorization callback URL: `http://localhost:5173/auth/github/callback`
  
- [ ] Setup `.env` file:
  ```env
  PORT=5000
  MONGO_URI=mongodb://localhost:27017/learning-platform
  JWT_SECRET=your_super_secret_jwt_key_here
  GITHUB_CLIENT_ID=your_github_client_id
  GITHUB_CLIENT_SECRET=your_github_client_secret
  ```

- [ ] Install dependency:
  ```bash
  cd server
  npm install axios
  ```

- [ ] Verify files sudah ada:
  - [ ] `server/routes/github.js` ✓
  - [ ] `server/models/User.js` (updated) ✓
  - [ ] `server/index.js` (updated) ✓

### Frontend Setup  
- [ ] Setup `.env.local` di folder `web`:
  ```env
  VITE_GITHUB_CLIENT_ID=your_github_client_id
  ```

- [ ] Verify files sudah ada:
  - [ ] `web/src/components/GitHubLoginButton.jsx` ✓
  - [ ] `web/src/pages/GitHubCallback.jsx` ✓

- [ ] Update `web/src/pages/Login.jsx`:
  ```jsx
  import GitHubLoginButton from '../components/GitHubLoginButton';
  
  // Di JSX Login form:
  <GitHubLoginButton />
  ```

- [ ] Update `web/src/App.jsx`:
  ```jsx
  import GitHubCallback from './pages/GitHubCallback';
  
  // Di Routes:
  <Route path="/auth/github/callback" element={<GitHubCallback />} />
  ```

### Testing Phase 1
```bash
# Terminal 1: Start MongoDB
mongod

# Terminal 2: Start Backend
cd server
npm run dev
# Expected: 🚀 Server on port 5000

# Terminal 3: Start Frontend
cd web
npm run dev
# Expected: Open http://localhost:5173

# Test: Klik "Login dengan GitHub" → Redirect ke GitHub → Authorize → Auto login
```

---

## **FASE 2: GitHub API Integration (PRIORITY: MEDIUM)**

### Features to Add
- [ ] Fetch user GitHub profile & repositories
- [ ] Display trending repositories for learning
- [ ] Link GitHub repositories ke learning materials
- [ ] Track GitHub contributions

### Implementation Files
- [ ] `server/routes/github-api.js` ✓
- [ ] `web/src/pages/GitHubProfile.jsx` ✓
- [ ] `web/src/pages/TrendingRepositories.jsx` ✓

### Add Routes to Server
Update `server/index.js`:
```javascript
const githubApiRoutes = require('./routes/github-api');
app.use('/api/auth/github', githubApiRoutes); // Already added for OAuth
// github-api routes will be under /api/auth/github
```

### Testing Phase 2
```bash
# After Phase 1 is working:
# 1. Login dengan GitHub
# 2. Check profile page
# 3. Browse trending repositories
# 4. View repository details
```

---

## **FASE 3: Advanced Features (PRIORITY: LOW)**

### 3.1 GitHub Issues as Learning Tasks
```javascript
// Component: IssuesList.jsx
// - Display GitHub issues dari repository
// - User bisa "claim" issue untuk dikerjakan
// - Track completion status
```

### 3.2 Contribution Tracking
```javascript
// Fetch user contributions dari GitHub API
// Show contribution graph & stats
// Gamification: badges saat milestones
```

### 3.3 Sync Progress to Gists
```javascript
// Auto-save learning progress ke GitHub Gists
// User punya backup di GitHub
// Shareable progress report
```

### 3.4 Repository Recommendations
```javascript
// AI-based recommendations based on:
// - User's learning level
// - Topics of interest
// - GitHub stars & popularity
// - Difficulty assessment
```

---

## **⚙️ Environment Variables Checklist**

### Backend `.env`
```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/learning-platform

# JWT
JWT_SECRET=your_jwt_secret_key_change_in_production

# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Optional: Personal GitHub Token (untuk fetch public data)
GITHUB_TOKEN=your_personal_github_token
```

### Frontend `.env.local`
```env
VITE_GITHUB_CLIENT_ID=your_github_client_id
VITE_API_URL=http://localhost:5000/api
```

### Frontend `.env.production`
```env
VITE_GITHUB_CLIENT_ID=your_github_client_id
VITE_API_URL=https://api.yourdomain.com
```

---

## **🔐 Security Checklist**

- [ ] Jangan commit `.env` ke GitHub (add ke `.gitignore`)
- [ ] Encrypt GitHub tokens di database
- [ ] Validate semua API requests
- [ ] Rate limit GitHub API calls
- [ ] Use HTTPS di production
- [ ] Rotate secrets regularly
- [ ] Add CSRF protection
- [ ] Validate OAuth state parameter
- [ ] Sanitize user input dari GitHub API
- [ ] Log auth events untuk audit trail

---

## **📊 Database Queries Useful**

```javascript
// Find user by GitHub ID
const user = await User.findOne({ githubId: 'username' });

// Get all users dengan GitHub integration
const users = await User.find({ githubId: { $exists: true } });

// Get user's top repositories (by stars)
const topRepos = user.repositories.sort((a,b) => b.stars - a.stars);

// Update GitHub stats
await User.updateOne(
  { _id: userId },
  { $set: { 'githubStats.followers': 100 } }
);
```

---

## **🚀 Deployment Checklist**

### Before Going Live
- [ ] Update GitHub OAuth app callback URL
- [ ] Setup HTTPS certificate
- [ ] Configure environment variables di production
- [ ] Setup GitHub Actions untuk CI/CD (optional)
- [ ] Test full OAuth flow di staging environment
- [ ] Setup error logging (Sentry, LogRocket)
- [ ] Performance monitoring (APM)
- [ ] Database backups automated

### GitHub Actions CI/CD Example
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: |
          cd server && npm install && npm test
          cd ../web && npm install && npm run build
  
  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.branch == 'main'
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Server
        run: |
          # Your deployment commands here
          ssh user@server "cd /app && git pull && npm install && npm start"
```

---

## **📞 Troubleshooting Guide**

### Issue: "Invalid client ID"
**Solusi:** 
- Check `GITHUB_CLIENT_ID` di `.env`
- Verify di GitHub Settings > OAuth Apps
- Pastikan Client ID copy-paste benar

### Issue: "Callback URL mismatch"
**Solusi:**
- Pastikan callback URL di GitHub OAuth App sama dengan aplikasi
- Development: `http://localhost:5173/auth/github/callback`
- Production: `https://yourdomain.com/auth/github/callback`

### Issue: "User belum login dengan GitHub"
**Solusi:**
- User harus login dengan GitHub terlebih dahulu
- Atau merge account jika login dengan email

### Issue: "Rate limit exceeded"
**Solusi:**
- Use authenticated requests (dengan token)
- Implement caching untuk GitHub API responses
- Use GitHub's conditional requests

### Issue: "MongoDB connection error"
**Solusi:**
- Pastikan MongoDB running
- Check `MONGO_URI` di `.env`
- Test connection: `mongo mongodb://localhost:27017`

---

## **📚 Resources & Documentation**

- [GitHub OAuth Documentation](https://docs.github.com/en/developers/apps/building-oauth-apps)
- [GitHub REST API v3](https://docs.github.com/en/rest)
- [GitHub API GraphQL](https://docs.github.com/en/graphql)
- [OAuth 2.0 Best Practices](https://tools.ietf.org/html/rfc6749)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Axios Documentation](https://axios-http.com/)
- [Express.js Security](https://expressjs.com/en/advanced/best-practice-security.html)

---

## **🎯 Next Steps**

1. **Immediately**: Implement Phase 1 (OAuth Setup)
2. **Within 1 week**: Implement Phase 2 (GitHub API Integration)
3. **Within 2 weeks**: Add advanced features (Phase 3)
4. **Within 3 weeks**: Deploy to production

---

## **❓ FAQ**

**Q: Berapa rate limit GitHub API?**
A: 60 requests/jam unauthenticated, 5000 requests/jam authenticated

**Q: Apakah bisa connect multiple GitHub accounts?**
A: Ya, buat separate account atau implement account linking feature

**Q: Bagaimana kalau user hilang GitHub token?**
A: Implement refresh token mechanism atau force re-authentication

**Q: Bisakah offline mode?**
A: Cache data locally, sync saat online kembali

---

**Last Updated**: 2026-05-24
**Status**: ✅ Ready for Implementation
