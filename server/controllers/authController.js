const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.register = async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim().toLowerCase();
    const { password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ msg: 'Lengkapi semua field' });
    if (password.length < 6) return res.status(400).json({ msg: 'Password minimal 6 karakter' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ msg: 'Email sudah terdaftar' });
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashed, role: 'Murid' });
    return res.status(201).json({ msg: 'Registrasi berhasil' });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const { password } = req.body;
    if (!email || !password) return res.status(400).json({ msg: 'Email dan password harus diisi' });
    const user = await User.findOne({ email });
    if (!user || !user.password || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ msg: 'Email atau password salah' });
    }
    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return res.json({
      token,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        isDemo: user.isDemo,
        githubConnected: Boolean(user.githubId)
      }
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};
