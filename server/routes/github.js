const express = require('express');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

router.post('/callback', async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ msg: 'Authorization code tidak ditemukan' });
    if (!process.env.GITHUB_CLIENT_ID || !process.env.GITHUB_CLIENT_SECRET) {
      return res.status(503).json({ msg: 'GitHub OAuth belum dikonfigurasi di server' });
    }

    const tokenResponse = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code
      },
      { headers: { Accept: 'application/json' } }
    );
    const { access_token: accessToken } = tokenResponse.data;
    if (!accessToken) {
      return res.status(401).json({ msg: tokenResponse.data.error_description || 'Otorisasi GitHub gagal' });
    }

    const headers = { Authorization: `Bearer ${accessToken}`, Accept: 'application/vnd.github+json' };
    const userResponse = await axios.get('https://api.github.com/user', { headers });
    const { id, login, name, avatar_url: avatar } = userResponse.data;
    let email = userResponse.data.email;
    if (!email) {
      const emailsResponse = await axios.get('https://api.github.com/user/emails', { headers });
      const selected = emailsResponse.data.find(item => item.primary && item.verified)
        || emailsResponse.data.find(item => item.verified);
      email = selected?.email;
    }
    email = (email || `${login}@users.noreply.github.com`).toLowerCase();

    let user = await User.findOne({ $or: [{ githubId: String(id) }, { email }] });
    if (!user) {
      user = new User({ name: name || login, email });
    }
    user.githubId = String(id);
    user.githubAvatar = avatar;
    user.githubToken = accessToken;
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return res.json({
      token,
      user: { name: user.name, email: user.email, avatar: user.githubAvatar, githubConnected: true }
    });
  } catch (error) {
    const message = error.response?.data?.message || 'Gagal login dengan GitHub';
    return res.status(error.response?.status === 401 ? 401 : 500).json({ msg: message });
  }
});

module.exports = router;
