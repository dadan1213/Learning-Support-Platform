require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const materialRoutes = require('./routes/materials');
const githubRoutes = require('./routes/github');

const app = express();
app.use(cors());
app.use(express.json());
connectDB();
app.use('/api/auth', authRoutes);
app.use('/api/auth/github', githubRoutes);
app.use('/api/materials', materialRoutes);

app.listen(process.env.PORT, () => console.log(`🚀 Server on port ${process.env.PORT}`));