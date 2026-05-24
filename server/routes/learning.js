const express = require('express');
const { getProgress, getVideos } = require('../controllers/learningController');

const router = express.Router();

router.get('/progress', getProgress);
router.get('/videos', getVideos);

module.exports = router;
