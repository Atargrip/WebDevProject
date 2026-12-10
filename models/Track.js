const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const trackScheme = new Schema({
    title: String,
    artist: String,
    duration: String,
    genre: String
}, { versionKey: false });

module.exports = mongoose.model('Track', trackScheme);
