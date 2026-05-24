const axios = require('axios');
const router = require('express').Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

// Get GitHub User Profile & Repositories
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user?.githubToken) {
      return res.status(400).json({ msg: 'User belum login dengan GitHub' });
    }

    // Fetch user profile & repos dari GitHub API
    const [profileRes, reposRes] = await Promise.all([
      axios.get('https://api.github.com/user', {
        headers: { Authorization: `Bearer ${user.githubToken}` }
      }),
      axios.get('https://api.github.com/user/repos?sort=updated&per_page=10', {
        headers: { Authorization: `Bearer ${user.githubToken}` }
      })
    ]);

    const profile = profileRes.data;
    const repos = reposRes.data;

    // Update user stats di database
    user.githubStats = {
      repositories: profile.public_repos,
      followers: profile.followers,
      following: profile.following
    };

    user.repositories = repos.map(repo => ({
      name: repo.name,
      url: repo.html_url,
      description: repo.description,
      stars: repo.stargazers_count
    }));

    await user.save();

    res.json({
      profile: {
        name: profile.name,
        login: profile.login,
        avatar: profile.avatar_url,
        bio: profile.bio,
        location: profile.location,
        followers: profile.followers,
        following: profile.following,
        public_repos: profile.public_repos
      },
      repositories: user.repositories
    });
  } catch (error) {
    console.error('GitHub API Error:', error.message);
    res.status(500).json({ msg: 'Gagal fetch profile GitHub' });
  }
});

// Get Specific Repository Details
router.get('/repo/:owner/:name', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { owner, name } = req.params;

    const repoRes = await axios.get(
      `https://api.github.com/repos/${owner}/${name}`,
      {
        headers: {
          Authorization: `Bearer ${user.githubToken || process.env.GITHUB_TOKEN}`
        }
      }
    );

    const repo = repoRes.data;

    res.json({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      watchers: repo.watchers_count,
      topics: repo.topics,
      created: repo.created_at,
      updated: repo.updated_at,
      readme: `https://raw.githubusercontent.com/${owner}/${name}/main/README.md`
    });
  } catch (error) {
    res.status(500).json({ msg: 'Gagal fetch repository details' });
  }
});

// Get Repository Issues (bisa digunakan sebagai learning tasks)
router.get('/repo/:owner/:name/issues', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { owner, name } = req.params;

    const issuesRes = await axios.get(
      `https://api.github.com/repos/${owner}/${name}/issues?state=open&per_page=20`,
      {
        headers: {
          Authorization: `Bearer ${user.githubToken || process.env.GITHUB_TOKEN}`
        }
      }
    );

    const issues = issuesRes.data.map(issue => ({
      id: issue.number,
      title: issue.title,
      description: issue.body,
      url: issue.html_url,
      labels: issue.labels.map(l => l.name),
      difficulty: issue.labels.find(l => 
        ['bug', 'enhancement', 'documentation'].includes(l.name)
      )?.name || 'unknown',
      comments: issue.comments,
      createdAt: issue.created_at,
      updatedAt: issue.updated_at
    }));

    res.json(issues);
  } catch (error) {
    res.status(500).json({ msg: 'Gagal fetch issues' });
  }
});

// Search Public Repositories (untuk recommendation engine)
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;

    const searchRes = await axios.get(
      `https://api.github.com/search/repositories?q=${query}&sort=stars&per_page=10`,
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github.v3+json'
        }
      }
    );

    const repos = searchRes.data.items.map(repo => ({
      name: repo.name,
      owner: repo.owner.login,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      topics: repo.topics
    }));

    res.json(repos);
  } catch (error) {
    res.status(500).json({ msg: 'Gagal search repositories' });
  }
});

// Get GitHub Trending Repositories
router.get('/trending/:language', async (req, res) => {
  try {
    const { language } = req.params;

    // GitHub tidak punya trending API resmi, gunakan alternatif
    // Atau query berdasarkan created date dan stars
    const query = language === 'all' 
      ? 'stars:>100 created:>2024-01-01'
      : `language:${language} stars:>50 created:>2024-01-01`;

    const trendingRes = await axios.get(
      `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=10`,
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`
        }
      }
    );

    const repos = trendingRes.data.items.map(repo => ({
      name: repo.name,
      owner: repo.owner.login,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      newStars: Math.floor(Math.random() * 100) // Simulasi untuk demo
    }));

    res.json(repos);
  } catch (error) {
    res.status(500).json({ msg: 'Gagal fetch trending' });
  }
});

module.exports = router;
