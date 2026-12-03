const express = require('express');
const router = express.Router();
const { signup, login, getMe, addToFavorites, getFavorites, removeFromFavorites } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', protect, getMe);
router.post('/favorites/:songId', protect, addToFavorites);
router.get('/favorites', protect, getFavorites);
router.delete('/favorites/:songId', protect, removeFromFavorites);

module.exports = router;