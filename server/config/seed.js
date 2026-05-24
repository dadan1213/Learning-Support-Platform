const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Material = require('../models/Material');
const Progress = require('../models/Progress');
const Video = require('../models/Video');
const { accounts, materials, progress, videos } = require('../data/seedData');

module.exports = async () => {
  for (const account of accounts) {
    const password = await bcrypt.hash(account.password, 10);
    await User.findOneAndUpdate(
      { email: account.email },
      { ...account, password, isDemo: true },
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
    );
  }

  await Promise.all(materials.map(material => Material.findOneAndUpdate(
    { legacyId: material.legacyId },
    material,
    { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
  )));

  await Promise.all(progress.map(item => Progress.findOneAndUpdate(
    { userEmail: item.userEmail, materialId: item.materialId },
    item,
    { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
  )));

  await Promise.all(videos.map(video => Video.findOneAndUpdate(
    { legacyId: video.legacyId },
    video,
    { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
  )));

  console.log('MongoDB seed ready: demo accounts and learning content');
};
