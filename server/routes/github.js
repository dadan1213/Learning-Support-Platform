const express = require('express');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// GitHub OAuth Callback
router.post('/callback', async (req, res) => {
  try {
    const { code } = req.body;
    
    // Tukar code dengan access token
    const tokenResponse = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      },
      { headers: { Accept: 'application/json' } }
    );

    const { access_token } = tokenResponse.data;

    // Ambil data user dari GitHub
    const userResponse = await axios.get('https://api.github.com/user', {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    const { login, name, email, avatar_url } = userResponse.data;

    // Simpan atau update user di database
    let user = await User.findOne({ githubId: login });
    if (!user) {
      user = await User.create({
        name: name || login,
        email: email || `${login}@github.com`,
        githubId: login,
        githubAvatar: avatar_url,
        githubToken: access_token,
      });
    } else {
      user.githubToken = access_token;
      await user.save();
    }

    // Generate JWT token
    const jwtToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.json({ token: jwtToken, name: user.name });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

module.exports = router;
