const Song = require('../models/songModel');

// @desc Get all songs for logged in user
// @route GET /api/songs
const getSongs = async (req, res) => {
    try {
        const songs = await Song.find({ owner: req.user.id });
        res.json(songs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get individual song
// @route GET /api/songs/:id
const getSongById = async (req, res) => {
    try {
        const song = await Song.findOne({ _id: req.params.id, owner: req.user.id });
        if (!song) {
            return res.status(404).json({ message: 'Song not found' });
        }
        res.json(song);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Create song
// @route POST /api/songs
const createSong = async (req, res) => {
    try {
        const { title, artist, album, duration, url } = req.body;

        if (!title || !artist) {
            return res.status(400).json({ message: 'Title and artist are required' });
        }

        const song = await Song.create({
            title,
            artist,
            album,
            duration,
            url,
            owner: req.user.id
        });

        res.status(201).json(song);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc Update song
// @route PUT /api/songs/:id
const updateSong = async (req, res) => {
    try {
        const song = await Song.findOne({ _id: req.params.id, owner: req.user.id });
        if (!song) {
            return res.status(404).json({ message: 'Song not found' });
        }

        const updatedSong = await Song.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedSong);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc Delete song
// @route DELETE /api/songs/:id
const deleteSong = async (req, res) => {
    try {
        const song = await Song.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
        if (!song) {
            return res.status(404).json({ message: 'Song not found' });
        }
        res.json({ message: 'Song deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getSongs, getSongById, createSong, updateSong, deleteSong };