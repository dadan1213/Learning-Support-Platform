const mongoose = require('mongoose');
module.exports = mongoose.model('User', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String },
  role: { type: String, enum: ['Admin', 'Murid'], default: 'Murid' },
  isDemo: { type: Boolean, default: false },
  // GitHub OAuth
  githubId: { type: String, unique: true, sparse: true },
  githubToken: { type: String },
  githubAvatar: { type: String },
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
  }
}, { timestamps: true }));
