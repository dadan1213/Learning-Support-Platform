const axios = require('axios');
const router = require('express').Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

const github = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  }
});

const authHeaders = token => token ? { Authorization: `Bearer ${token}` } : {};

function summary(repo) {
  return {
    name: repo.name,
    owner: repo.owner.login,
    description: repo.description,
    url: repo.html_url,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    topics: repo.topics || [],
    updatedAt: repo.updated_at
  };
}

function respondError(res, error, fallback) {
  if (error.response?.status === 404) return res.status(404).json({ msg: 'Repository tidak ditemukan' });
  if (error.response?.status === 403) {
    return res.status(503).json({ msg: 'Batas permintaan GitHub tercapai. Coba kembali nanti.' });
  }
  return res.status(500).json({ msg: fallback });
}

router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user?.githubToken) return res.status(400).json({ msg: 'Hubungkan akun GitHub terlebih dahulu' });
    const headers = authHeaders(user.githubToken);
    const [profileResponse, reposResponse] = await Promise.all([
      github.get('/user', { headers }),
      github.get('/user/repos', { headers, params: { sort: 'updated', per_page: 12 } })
    ]);
    const profile = profileResponse.data;
    const repositories = reposResponse.data.map(summary);
    user.githubStats = {
      repositories: profile.public_repos,
      followers: profile.followers,
      following: profile.following
    };
    user.repositories = repositories.map(repo => ({
      name: repo.name, url: repo.url, description: repo.description, stars: repo.stars
    }));
    await user.save();
    return res.json({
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
      repositories
    });
  } catch (error) {
    return respondError(res, error, 'Gagal mengambil profil GitHub');
  }
});

router.get('/repo/:owner/:name', async (req, res) => {
  try {
    const path = `/repos/${encodeURIComponent(req.params.owner)}/${encodeURIComponent(req.params.name)}`;
    const response = await github.get(path, { headers: authHeaders(process.env.GITHUB_TOKEN) });
    const repo = response.data;
    return res.json({
      ...summary(repo),
      watchers: repo.subscribers_count,
      openIssues: repo.open_issues_count,
      license: repo.license?.spdx_id || null,
      defaultBranch: repo.default_branch,
      createdAt: repo.created_at
    });
  } catch (error) {
    return respondError(res, error, 'Gagal mengambil detail repository');
  }
});

router.get('/repo/:owner/:name/issues', async (req, res) => {
  try {
    const path = `/repos/${encodeURIComponent(req.params.owner)}/${encodeURIComponent(req.params.name)}/issues`;
    const response = await github.get(path, {
      headers: authHeaders(process.env.GITHUB_TOKEN),
      params: { state: 'open', per_page: 10 }
    });
    return res.json(response.data.filter(issue => !issue.pull_request).map(issue => ({
      id: issue.number,
      title: issue.title,
      url: issue.html_url,
      labels: issue.labels.map(label => label.name),
      comments: issue.comments,
      updatedAt: issue.updated_at
    })));
  } catch (error) {
    return respondError(res, error, 'Gagal mengambil learning tasks dari GitHub');
  }
});

router.get('/search', async (req, res) => {
  try {
    const query = req.query.q?.trim();
    if (!query) return res.status(400).json({ msg: 'Masukkan kata kunci repository' });
    const response = await github.get('/search/repositories', {
      headers: authHeaders(process.env.GITHUB_TOKEN),
      params: { q: query, sort: 'stars', order: 'desc', per_page: 12 }
    });
    return res.json(response.data.items.map(summary));
  } catch (error) {
    return respondError(res, error, 'Gagal mencari repository');
  }
});

router.get('/trending/:language', async (req, res) => {
  try {
    const language = req.params.language.toLowerCase();
    const supported = ['all', 'javascript', 'typescript', 'python', 'java', 'go', 'rust'];
    if (!supported.includes(language)) return res.status(400).json({ msg: 'Bahasa tidak didukung' });
    const date = new Date();
    date.setDate(date.getDate() - 365);
    const terms = [language === 'all' ? null : `language:${language}`, 'stars:>20', `created:>${date.toISOString().slice(0, 10)}`];
    const response = await github.get('/search/repositories', {
      headers: authHeaders(process.env.GITHUB_TOKEN),
      params: { q: terms.filter(Boolean).join(' '), sort: 'stars', order: 'desc', per_page: 12 }
    });
    return res.json(response.data.items.map(summary));
  } catch (error) {
    return respondError(res, error, 'Gagal mengambil repository populer');
  }
});

module.exports = router;
