const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getPlaylists, getPlaylistById, createPlaylist, updatePlaylist, addSongToPlaylist, deletePlaylist, deleteSong } = require('../controllers/playlistController');

router.route('/').get(protect, getPlaylists).post(protect, createPlaylist);
router.route('/:id').get(protect, getPlaylistById).put(protect, updatePlaylist).delete(protect, deletePlaylist);
router.route('/:id/songs').post(protect, addSongToPlaylist);
router.route('/:id/songs/:songId').delete(protect, deleteSong);

module.exports = router;