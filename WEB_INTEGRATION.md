# 🌐 Web App Integration Guide

## Using Shared Services in Web App

### 1. Installation

```bash
# Already have axios in web/package.json
# Shared services use relative imports
```

### 2. Update Web API Client

Replace `web/src/services/api.js` with imports from shared services:

```javascript
// web/src/services/api.js - NEW VERSION
import {
  apiClient,
  AuthService,
  MaterialsService,
  GitHubService,
} from '../../../shared/index.js';

// Re-export for backwards compatibility
export default apiClient;
export { AuthService, MaterialsService, GitHubService };
```

### 3. Update Authentication Context

```javascript
// web/src/context/AuthContext.jsx
import { AuthService } from '../services/api.js';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Check if authenticated
        const isAuth = await AuthService.isAuthenticated();
        if (isAuth) {
          const userData = await AuthService.getCurrentUser();
          setUser(userData);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      }
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    const response = await AuthService.login(email, password);
    setUser({ name: response.name, email });
    return response;
  };

  const logout = async () => {
    await AuthService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

### 4. Update Components to Use Shared Services

#### Login Page
```javascript
// web/src/pages/Login.jsx
import { AuthService } from '../services/api.js';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await AuthService.login(email, password);
      // Redirect to home
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      {/* form inputs */}
    </form>
  );
}
```

#### Materials Page
```javascript
// web/src/pages/MateriPembelajaran.jsx
import { MaterialsService } from '../services/api.js';

export default function MateriPembelajaran() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const data = await MaterialsService.getAll();
        setMaterials(data);
      } catch (error) {
        console.error('Failed to fetch materials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMaterials();
  }, []);

  return (
    <div>
      {materials.map(material => (
        <div key={material._id}>{material.title}</div>
      ))}
    </div>
  );
}
```

#### GitHub Integration
```javascript
// web/src/pages/TrendingRepositories.jsx
import { GitHubService } from '../services/api.js';

export default function TrendingRepositories() {
  const [repos, setRepos] = useState([]);
  const [language, setLanguage] = useState('javascript');

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const data = await GitHubService.getTrending(language);
        setRepos(data);
      } catch (error) {
        console.error('Failed to fetch trending:', error);
      }
    };

    fetchTrending();
  }, [language]);

  const languages = GitHubService.getPopularLanguages();

  return (
    <div>
      {languages.map(lang => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          active={language === lang}
        >
          {lang}
        </button>
      ))}

      {repos.map(repo => (
        <div key={repo.name}>{repo.name}</div>
      ))}
    </div>
  );
}
```

### 5. Environment Setup

Update `web/.env.local`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GITHUB_CLIENT_ID=your_github_client_id
```

### 6. Update Vite Config

Ensure shared services can be imported:

```javascript
// web/vite.config.js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@shared': '/shared',
    }
  }
})
```

---

## File Structure After Integration

```
web/
├── src/
│   ├── services/
│   │   └── api.js         (now imports from shared)
│   ├── context/
│   │   └── AuthContext.jsx (updated)
│   ├── pages/
│   │   ├── Login.jsx      (uses AuthService)
│   │   ├── MateriPembelajaran.jsx (uses MaterialsService)
│   │   └── TrendingRepositories.jsx (uses GitHubService)
│   └── App.jsx
├── .env.local
├── package.json
└── vite.config.js (updated)
```

---

## Testing Web Integration

```bash
cd web
npm run dev

# Test flows:
1. Login page → uses AuthService.login()
2. Home page → loads materials with MaterialsService.getAll()
3. Trending page → loads repos with GitHubService.getTrending()
4. Material detail → uses MaterialsService.getById()
```

---

## Benefits

✅ Code reuse with mobile app
✅ Consistent API handling
✅ Easier maintenance
✅ Type-safe (if using TypeScript)
✅ Better error handling
