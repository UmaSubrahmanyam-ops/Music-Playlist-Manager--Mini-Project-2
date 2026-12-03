const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getSongs, getSongById, createSong, updateSong, deleteSong } = require('../controllers/songController');

router.route('/').get(protect, getSongs).post(protect, createSong);
router.route('/:id').get(protect, getSongById).put(protect, updateSong).delete(protect, deleteSong);

module.exports = router;