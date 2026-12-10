const db = require('../data/mySQL');

const renderIndex = async (req, res) => {
    try {
        const [tracks] = await db.query("SELECT * FROM tracks");
        res.render("crud/index.hbs", { layout: false, track: tracks, tracks: tracks, baseUrl: 'mysql' });
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const renderCreate = (req, res) => {
    res.render("crud/create.hbs", { layout: false, baseUrl: 'mysql' });
};

const handleCreateForm = async (req, res) => {
    try {
        const { title, artist, duration, genre } = req.body;
        await db.query(
            "INSERT INTO tracks (title, artist, duration, genre) VALUES (?, ?, ?, ?)",
            [title, artist, duration, genre]
        );
        res.redirect("/mysql");
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const renderEdit = async (req, res) => {
    try {
        const [tracks] = await db.query("SELECT * FROM tracks WHERE id = ?", [req.params.id]);
        if (tracks.length === 0) return res.sendStatus(404);
        res.render("crud/edit.hbs", { layout: false, track: tracks[0], baseUrl: 'mysql' });
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const handleEditForm = async (req, res) => {
    try {
        const { title, artist, duration, genre } = req.body;
        await db.query(
            "UPDATE tracks SET title = ?, artist = ?, duration = ?, genre = ? WHERE id = ?",
            [title, artist, duration, genre, req.params.id]
        );
        res.redirect("/mysql");
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const handleDeleteForm = async (req, res) => {
    try {
        await db.query("DELETE FROM tracks WHERE id = ?", [req.params.id]);
        res.redirect("/mysql");
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};


const getMusic = async (req, res) => {
    try {
        const [tracks] = await db.query("SELECT * FROM tracks");
        res.json(tracks);
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const getMusicById = async (req, res) => {
    try {
        const [tracks] = await db.query("SELECT * FROM tracks WHERE id = ?", [req.params.id]);
        if (tracks.length === 0) return res.sendStatus(404);
        res.json(tracks[0]);
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const createMusic = async (req, res) => {
    try {
        const { title, artist, duration, genre } = req.body;
        const [result] = await db.query(
            "INSERT INTO tracks (title, artist, duration, genre) VALUES (?, ?, ?, ?)",
            [title, artist, duration, genre]
        );
        res.status(201).json({ id: result.insertId, title, artist, duration, genre });
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const updateMusic = async (req, res) => {
    try {
        const { title, artist, duration, genre } = req.body;
        await db.query(
            "UPDATE tracks SET title = ?, artist = ?, duration = ?, genre = ? WHERE id = ?",
            [title, artist, duration, genre, req.params.id]
        );
        res.json({ message: "Трек обновлен" });
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
    }
};

const deleteMusic = async (req, res) => {
    try {
        await db.query("DELETE FROM tracks WHERE id = ?", [req.params.id]);
        res.json({ message: "Трек удален" });
    } catch (err) {
        console.log(err);
        res.sendStatus(500);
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
