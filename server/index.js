require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const materialRoutes = require('./routes/materials');
const githubRoutes = require('./routes/github');
const githubApiRoutes = require('./routes/github-api');

const app = express();
app.use(cors({ origin: process.env.WEB_URL || 'http://localhost:5173' }));
app.use(express.json());

connectDB();

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/auth/github', githubRoutes);
app.use('/api/auth/github', githubApiRoutes);
app.use('/api/materials', materialRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server on port ${port}`));
