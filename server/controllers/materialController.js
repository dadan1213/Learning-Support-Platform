const Material = require('../models/Material');
exports.getAll = async (_, res) => {
  const data = await Material.find().sort({ createdAt: -1 });
  res.json(data);
};
exports.getById = async (req, res) => {
  const mat = await Material.findById(req.params.id);
  if (!mat) return res.status(404).json({ msg: 'Materi tidak ditemukan' });
  res.json(mat);
};