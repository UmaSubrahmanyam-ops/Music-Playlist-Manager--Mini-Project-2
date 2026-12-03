const mongoose = require('mongoose');

const songSchema = mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    artist: {
        type: String,
        required: [true, 'Artist is required'],
        trim: true
    },
    album: {
        type: String,
        trim: true
    },
    duration: {
        type: Number,
        default: 0
    },
    url: {
        type: String,
        trim: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Song', songSchema);