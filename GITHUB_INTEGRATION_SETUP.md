# 🔗 GitHub Integration Guide

## **1️⃣ SETUP GITHUB OAuth APPLICATION**

### Step 1: Buat GitHub OAuth App
1. Pergi ke: https://github.com/settings/developers
2. Pilih **New OAuth App**
3. Isi form:
   - **Application name**: Learning Support Platform
   - **Homepage URL**: http://localhost:5173 (development)
   - **Authorization callback URL**: http://localhost:5173/auth/github/callback
   - Klik **Create**

4. Copy **Client ID** dan **Client Secret**

### Step 2: Setup Environment Variables

**Backend (.env)**:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/learning-platform
JWT_SECRET=your_jwt_secret_key
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

**Frontend (.env.local)**:
```env
VITE_GITHUB_CLIENT_ID=your_github_client_id
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Install Dependencies

**Backend**:
```bash
cd server
npm install axios
npm install --save-dev nodemon
```

**Frontend**:
```bash
cd web
npm install react-router-dom  # jika belum ada
```

### Step 4: Update Files

#### a) Update `src/App.jsx` - Tambahkan Route
```jsx
import GitHubCallback from './pages/GitHubCallback';

// Dalam Routes:
<Route path="/auth/github/callback" element={<GitHubCallback />} />
```

#### b) Update `src/pages/Login.jsx` - Tambahkan GitHub Button
```jsx
import GitHubLoginButton from '../components/GitHubLoginButton';

// Dalam JSX (sebelum atau sesudah form login):
<GitHubLoginButton />
```

---

## **2️⃣ OPSI INTEGRASI LAINNYA**

### **2. Fetch GitHub Repositories sebagai Learning Material**
```javascript
// Tambahkan endpoint di server untuk fetch repos
router.get('/repositories/:githubId', async (req, res) => {
  const user = await User.findOne({ githubId: req.params.githubId });
  if (!user?.githubToken) return res.status(401).json({ msg: 'No GitHub token' });

  try {
    const repos = await axios.get('https://api.github.com/user/repos', {
      headers: { Authorization: `Bearer ${user.githubToken}` }
    });
    res.json(repos.data);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});
```

### **3. GitHub Actions untuk CI/CD**
Buat `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Server
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy Server
        run: |
          cd server
          npm install
          npm test
      - name: Deploy Web
        run: |
          cd web
          npm install
          npm run build
```

### **4. GitHub Pages untuk Web App**
```json
// web/package.json
{
  "homepage": "https://yourusername.github.io/learning-support-platform",
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

### **5. Fetch Issues & Pull Requests sebagai Tutorial**
```javascript
router.get('/github-issues/:owner/:repo', async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const issues = await axios.get(
      `https://api.github.com/repos/${owner}/${repo}/issues`,
      { headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } }
    );
    res.json(issues.data);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});
```

---

## **✅ Testing GitHub OAuth**

1. Start server:
```bash
cd server
npm run dev  # atau node index.js
```

2. Start web app:
```bash
cd web
npm run dev
```

3. Akses http://localhost:5173/login
4. Klik tombol "Login dengan GitHub"
5. Authorized aplikasi di GitHub
6. Seharusnya redirect ke home page

---

## **📝 Checklist Implementasi**
- [ ] Buat GitHub OAuth Application
- [ ] Set environment variables (.env)
- [ ] Install axios di backend
- [ ] Update User model dengan GitHub fields
- [ ] Buat routes/github.js
- [ ] Update server/index.js
- [ ] Buat GitHubLoginButton component
- [ ] Buat GitHubCallback page
- [ ] Update Login page
- [ ] Update App.jsx routes
- [ ] Test login flow

---

## **🚀 Production Deployment**

Update callback URL di GitHub Settings ke production domain:
```
https://yourdomain.com/auth/github/callback
```

Dan update environment variables:
```env
VITE_API_URL=https://api.yourdomain.com
```
