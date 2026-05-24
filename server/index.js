require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const seedDatabase = require('./config/seed');
const authRoutes = require('./routes/auth');
const materialRoutes = require('./routes/materials');
const learningRoutes = require('./routes/learning');
const githubRoutes = require('./routes/github');
const githubApiRoutes = require('./routes/github-api');

const app = express();
const allowedOrigins = [
  process.env.WEB_URL || 'http://localhost:5173',
  'http://localhost:8081',
  'http://localhost:8082',
  'http://localhost:19006'
];

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin tidak diizinkan oleh CORS'));
  }
}));
app.use(express.json());

app.get('/api/health', (_, res) => res.json({
  status: 'ok',
  database: mongoose.connection.readyState === 1 ? 'mongodb-connected' : 'mongodb-disconnected'
}));
app.use('/api/auth', authRoutes);
app.use('/api/auth/github', githubRoutes);
app.use('/api/auth/github', githubApiRoutes);
app.use('/api/materials', materialRoutes);
app.use('/api/learning', learningRoutes);

const port = process.env.PORT || 5000;

async function start() {
  try {
    await connectDB();
    await seedDatabase();
    app.listen(port, () => console.log(`Server on port ${port}`));
  } catch (error) {
    console.error(`Server gagal dimulai: ${error.message}`);
    process.exitCode = 1;
  }
}

start();
