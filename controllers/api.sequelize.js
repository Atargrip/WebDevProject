const Track = require('../models/SequelizeTrack');

const renderIndex = async (req, res) => {
    try {
        const tracks = await Track.findAll({ raw: true });
        res.render('crud/index.hbs', {
            layout: false,
            track: tracks,
            baseUrl: 'sequelize'
        });
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
};

const renderCreate = (req, res) => {
    res.render('crud/create.hbs', { layout: false, baseUrl: 'sequelize' });
};

const handleCreateForm = async (req, res) => {
    try {
        const { title, artist, duration, genre } = req.body;
        await Track.create({ title, artist, duration, genre });
        res.redirect('/sequelize');
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
};

const renderEdit = async (req, res) => {
    try {
        const track = await Track.findByPk(req.params.id, { raw: true });
        if (!track) return res.sendStatus(404);
        res.render('crud/edit.hbs', { layout: false, track, baseUrl: 'sequelize' });
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
};

const handleEditForm = async (req, res) => {
    try {
        const { title, artist, duration, genre } = req.body;
        await Track.update(
            { title, artist, duration, genre },
            { where: { id: req.params.id } }
        );
        res.redirect('/sequelize');
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
};

const handleDeleteForm = async (req, res) => {
    try {
        await Track.destroy({ where: { id: req.params.id } });
        res.redirect('/sequelize');
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
};

const getMusic = async (req, res) => {
    try {
        const tracks = await Track.findAll();
        res.json(tracks);
    } catch (err) {
        res.status(500).json({ error: 'Ошибка сервера' });
    }
};

const getMusicById = async (req, res) => {
    try {
        const track = await Track.findByPk(req.params.id);
        if (!track) return res.status(404).json({ error: 'Трек не найден' });
        res.json(track);
    } catch (err) {
        res.status(500).json({ error: 'Ошибка сервера' });
    }
};

const createMusic = async (req, res) => {
    try {
        const newTrack = await Track.create(req.body);
        res.status(201).json(newTrack);
    } catch (err) {
        res.status(500).json({ error: 'Ошибка сервера' });
    }
};

const updateMusic = async (req, res) => {
    try {
        await Track.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Трек обновлен' });
    } catch (err) {
        res.status(500).json({ error: 'Ошибка сервера' });
    }
};

const deleteMusic = async (req, res) => {
    try {
        await Track.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Трек удален' });
    } catch (err) {
        res.status(500).json({ error: 'Ошибка сервера' });
    }
};

module.exports = {
    renderIndex,
    renderCreate,
    handleCreateForm,
    renderEdit,
    handleEditForm,
    handleDeleteForm,
    getMusic,
    getMusicById,
    createMusic,
    updateMusic,
    deleteMusic
};