const mongoose = require('mongoose');

module.exports = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI wajib diisi agar server dapat memakai MongoDB');
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');
};
