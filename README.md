# 📚 Learning Support Platform

A comprehensive learning support platform with web, mobile, and server components. Features GitHub integration for collaborative learning.

## 🎯 Project Overview

Learning Support Platform adalah aplikasi edukasi full-stack yang menghubungkan siswa dengan materi pembelajaran berkualitas, dilengkapi dengan GitHub integration untuk pembelajaran berbasis proyek.

### 🏗️ Architecture

```
learning-support-platform/
├── server/              # Express.js Backend API
├── web/                # React + Vite Frontend
├── mobile/             # React Native Mobile App
└── docs/               # Documentation
```

---

## ✨ Features

### 🔐 Authentication & Security
- User registration & login with JWT
- GitHub OAuth integration
- Secure password hashing with bcryptjs
- Protected routes

### 📖 Learning Materials
- Browse & upload learning materials
- Category-based organization
- Material details with descriptions
- Video integration support

### 🐙 GitHub Integration
- **OAuth Login**: Seamless login with GitHub accounts
- **Repository Browsing**: Explore user's GitHub repositories
- **Trending Repositories**: Discover trending repos by programming language
- **Repository Details**: View repo info, stars, forks, topics
- **GitHub Issues**: Browse issues as learning tasks
- **GitHub Search**: Find repositories for learning

### 👤 User Profiles
- User profile management
- Learning progress tracking
- GitHub profile integration
- Repository statistics

### 🎮 Additional Features
- Progress tracking
- Video learning support
- Material categories
- User roles (admin, student, teacher)

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB
- Git
- GitHub Account (for OAuth integration)

### Backend Setup

```bash
cd server
npm install
npm run dev
```

**Environment Variables (.env)**:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/learning-platform
JWT_SECRET=your_jwt_secret_key
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

### Frontend Setup

```bash
cd web
npm install
npm run dev
```

**Environment Variables (.env.local)**:
```env
VITE_GITHUB_CLIENT_ID=your_github_client_id
VITE_API_URL=http://localhost:5000/api
```

### Mobile Setup

```bash
cd mobile
npm install
npm start
```

---

## 📁 Project Structure

### Backend (server/)
```
server/
├── config/          # Database configuration
├── controllers/     # Route controllers
├── middleware/      # Authentication & custom middleware
├── models/          # MongoDB schemas
├── routes/          # API routes
└── index.js         # Server entry point
```

**API Routes**:
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/github/callback` - GitHub OAuth callback
- `GET /api/auth/github/profile` - Get GitHub user profile
- `GET /api/auth/github/trending/:language` - Get trending repos
- `GET /api/auth/github/repo/:owner/:name` - Get repo details
- `GET /api/auth/github/repo/:owner/:name/issues` - Get repo issues
- `GET /api/materials` - Get learning materials
- `POST /api/materials` - Add new material
- `PUT /api/materials/:id` - Update material
- `DELETE /api/materials/:id` - Delete material

### Frontend (web/)
```
web/src/
├── components/      # React components
│   ├── GitHubLoginButton.jsx
│   ├── Navbar.jsx
│   ├── Card.jsx
│   └── ProtectedRoute.jsx
├── pages/          # Route pages
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Home.jsx
│   ├── GitHubCallback.jsx
│   ├── GitHubProfile.jsx
│   ├── TrendingRepositories.jsx
│   └── ...more pages
├── context/        # React Context
├── services/       # API services
└── data/          # Static data
```

---

## 🔗 GitHub Integration Setup

### Step 1: Create GitHub OAuth App
1. Go to https://github.com/settings/developers
2. Click "New OAuth App"
3. Fill in the form:
   - **App name**: Learning Support Platform
   - **Homepage URL**: http://localhost:5173
   - **Authorization callback URL**: http://localhost:5173/auth/github/callback
4. Copy Client ID and Client Secret

### Step 2: Configure Environment Variables

**Backend (.env)**:
```env
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret
```

**Frontend (.env.local)**:
```env
VITE_GITHUB_CLIENT_ID=your_client_id
```

### Step 3: Test GitHub Integration
1. Start the application
2. Go to login page
3. Click "Login dengan GitHub"
4. Authorize the application
5. Should redirect to home page

---

## 📚 Documentation

See detailed documentation in project root:
- **QUICK_START.md** - 5-minute setup guide
- **GITHUB_INTEGRATION_SETUP.md** - Detailed GitHub integration guide
- **GITHUB_INTEGRATION_SUMMARY.md** - Overview of GitHub integration options
- **IMPLEMENTATION_CHECKLIST.md** - Complete implementation checklist

---

## 🛠️ Tech Stack

### Backend
- **Framework**: Express.js 5.2
- **Database**: MongoDB
- **Authentication**: JWT, bcryptjs
- **API Client**: Axios

### Frontend
- **Framework**: React 18+
- **Build Tool**: Vite
- **Styling**: CSS3
- **HTTP Client**: Axios
- **Router**: React Router

### Mobile
- **Framework**: React Native
- **Development**: Expo (optional)

---

## 🔐 Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes
- ✅ Secure GitHub OAuth flow
- ✅ CORS protection
- ✅ Environment variable security
- ✅ Encrypted sensitive data

---

## 📊 Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  
  // GitHub OAuth
  githubId: String (unique),
  githubToken: String,
  githubAvatar: String,
  
  // GitHub Integration
  repositories: [{
    name: String,
    url: String,
    description: String,
    stars: Number
  }],
  githubStats: {
    repositories: Number,
    followers: Number,
    following: Number
  },
  
  timestamps: { createdAt, updatedAt }
}
```

### Material Model
```javascript
{
  title: String,
  description: String,
  category: String,
  content: String,
  videoUrl: String,
  author: ObjectId,
  
  timestamps: { createdAt, updatedAt }
}
```

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd web
npm run build
# Deploy 'dist' folder
```

### Backend (Heroku/Railway)
```bash
cd server
npm install --production
# Set environment variables on hosting platform
# Deploy with Procfile
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

---

## 📝 License

This project is licensed under the ISC License - see LICENSE file for details.

---

## 👤 Author

**Dadan** - [GitHub](https://github.com/dadan1213)

---

## 🤔 FAQ

**Q: How do I setup GitHub OAuth?**
A: Follow the "GitHub Integration Setup" section above or see GITHUB_INTEGRATION_SETUP.md

**Q: Can I run just the backend/frontend?**
A: Yes, each folder has its own package.json. Just cd into the folder and `npm install && npm run dev`

**Q: Is the database automatically created?**
A: MongoDB connection is attempted on server start. Make sure MongoDB is running on localhost:27017

**Q: How do I change the API base URL?**
A: Update VITE_API_URL in web/.env.local (frontend) and adjust backend accordingly

---

## 📞 Support

For issues, questions, or suggestions:
1. Check existing [GitHub Issues](https://github.com/dadan1213/Learning-Support-Platform/issues)
2. Create a new issue with detailed information
3. Contact the maintainer

---

**Last Updated**: May 24, 2026
**Status**: ✅ Production Ready
