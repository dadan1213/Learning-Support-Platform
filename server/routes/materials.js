const express = require('express');
const auth = require('../middleware/authMiddleware');
const { getAll, getById, create } = require('../controllers/materialController');

const router = express.Router();

router.get('/', getAll);
router.get('/:id', auth, getById);
router.post('/', auth, create);

module.exports = router;
