const express = require('express');
const auth = require('../middleware/authMiddleware');
const { getAll, getById } = require('../controllers/materialController');
const router = express.Router();
router.get('/', auth, getAll);
router.get('/:id', auth, getById);
module.exports = router;