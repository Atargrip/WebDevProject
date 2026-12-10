const Track = require('../models/Track');

const getMusic = async (req, res) => {
    try {
        const tracks = await Track.find({});
        res.send(tracks);
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const getMusicById = async (req, res) => {
    try {
        const id = req.params.id;
        const track = await Track.findById(id);
        if (track) return res.send(track);
        res.sendStatus(404);
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const createMusic = async (req, res) => {
    try {
        if (!req.body) return res.sendStatus(400);

        const { title, artist, duration, genre } = req.body;
        const track = new Track({ title, artist, duration, genre });
        await track.save();
        res.send(track);
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const updateMusic = async (req, res) => {
    try {
        if (!req.body) return res.sendStatus(400);

        const id = req.params.id;
        const { title, artist, duration, genre } = req.body;
        const track = await Track.findByIdAndUpdate(
            id,
            { title, artist, duration, genre },
            { new: true }
        );

        if (track) return res.send(track);
        res.sendStatus(404);
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const deleteMusic = async (req, res) => {
    try {
        const id = req.params.id;
        const track = await Track.findByIdAndDelete(id);
        if (track) return res.send(track);
        res.sendStatus(404);
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

module.exports = {
    getMusic,
    getMusicById,
    createMusic,
    updateMusic,
    deleteMusic
};
