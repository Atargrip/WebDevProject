const db = require('../data/db');

const getJson = (req, res) => {
    res.json({
        service: 'Music Streaming API',
        status: 'online',
        version: '1.0.0',
        description: 'Сервис потоковой передачи музыки (SQLite Database)'
    });
};

const getUsers = (req, res) => {
    try {
        const users = db.prepare('SELECT * FROM users').all();
        res.json(users);
    } catch (error) {
        console.error('Ошибка чтения users из БД:', error);
        res.status(500).json({ error: 'Ошибка сервера при чтении пользователей' });
    }
};

const getUser = (req, res) => {
    try {
        const id = req.params.id || req.query.id;

        if (id) {
            const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
            if (!user) {
                return res.status(404).json({ error: 'Пользователь не найден' });
            }
            return res.json(user);
        }

        const firstUser = db.prepare('SELECT * FROM users ORDER BY id ASC LIMIT 1').get();
        res.json(firstUser || {});
    } catch (error) {
        console.error('Ошибка чтения user из БД:', error);
        res.status(500).json({ error: 'Ошибка сервера при чтении пользователя' });
    }
};

const createUser = (req, res) => {
    try {
        const { name, email, subscription, favoriteGenre, id } = req.body;

        if (!name || typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({ error: 'Имя пользователя (name) обязательно' });
        }
        if (!email || typeof email !== 'string' || !email.trim()) {
            return res.status(400).json({ error: 'Email пользователя обязателен' });
        }

        let stmt;
        let info;
        if (id) {
            stmt = db.prepare(
                'INSERT INTO users (id, name, email, subscription, favoriteGenre) VALUES (?, ?, ?, ?, ?)'
            );
            info = stmt.run(id, name.trim(), email.trim(), subscription || 'free', favoriteGenre || null);
        } else {
            stmt = db.prepare(
                'INSERT INTO users (name, email, subscription, favoriteGenre) VALUES (?, ?, ?, ?)'
            );
            info = stmt.run(name.trim(), email.trim(), subscription || 'free', favoriteGenre || null);
        }

        const createdUser = db.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid);
        res.status(201).json({ message: 'Пользователь создан', data: createdUser });
    } catch (error) {
        if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({ error: 'Пользователь с таким email уже существует' });
        }
        console.error('Ошибка создания пользователя:', error);
        res.status(500).json({ error: 'Ошибка сервера при создании пользователя' });
    }
};


const getMusic = (req, res) => {
    try {
        const { genre, artist } = req.query;

        let query = 'SELECT * FROM tracks WHERE 1=1';
        const params = [];

        if (genre) {
            query += ' AND LOWER(genre) = LOWER(?)';
            params.push(genre);
        }
        if (artist) {
            query += ' AND LOWER(artist) LIKE LOWER(?)';
            params.push(`%${artist}%`);
        }

        const tracks = db.prepare(query).all(...params);
        res.json(tracks);
    } catch (error) {
        console.error('Ошибка чтения music из БД:', error);
        res.status(500).json({ error: 'Ошибка сервера при чтении треков' });
    }
};

const getMusicById = (req, res) => {
    try {
        const id = req.params.id || req.query.id;

        if (id) {
            const track = db.prepare('SELECT * FROM tracks WHERE id = ?').get(id);
            if (!track) {
                return res.status(404).json({ error: 'Трек не найден' });
            }
            return res.json(track);
        }

        const firstTrack = db.prepare('SELECT * FROM tracks ORDER BY id ASC LIMIT 1').get();
        res.json(firstTrack || {});
    } catch (error) {
        console.error('Ошибка чтения music по ID из БД:', error);
        res.status(500).json({ error: 'Ошибка сервера при чтении трека' });
    }
};

const createMusic = (req, res) => {
    try {
        const { title, artist, duration, genre } = req.body;

        if (!title || typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({ error: 'Название (title) не должно быть пустым' });
        }

        if (!artist || typeof artist !== 'string' || !artist.trim()) {
            return res.status(400).json({ error: 'Исполнитель (artist) не должен быть пустым' });
        }

        if (!genre || typeof genre !== 'string' || !genre.trim()) {
            return res.status(400).json({ error: 'Жанр (genre) не должен быть пустым' });
        }

        const durationRegex = /^\d{1,2}:\d{2}$/;
        if (!duration || typeof duration !== 'string' || !durationRegex.test(duration.trim())) {
            return res.status(400).json({
                error: `Неверный формат duration: "${duration}". Ожидается формат М:СС (например, "3:45")`
            });
        }

        const stmt = db.prepare(
            'INSERT INTO tracks (title, artist, duration, genre) VALUES (?, ?, ?, ?)'
        );
        const info = stmt.run(title.trim(), artist.trim(), duration.trim(), genre.trim());

        const newTrack = db.prepare('SELECT * FROM tracks WHERE id = ?').get(info.lastInsertRowid);
        return res.status(201).json({ message: 'Трек добавлен', data: newTrack });
    } catch (error) {
        console.error('Ошибка добавления трека в БД:', error);
        return res.status(500).json({ error: 'Ошибка сервера при добавлении трека' });
    }
};

const deleteMusic = (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!id || isNaN(id)) {
            return res.status(400).json({ error: 'Некорректный ID трека' });
        }

        const stmt = db.prepare('DELETE FROM tracks WHERE id = ?');
        const info = stmt.run(id);

        if (info.changes === 0) {
            return res.status(404).json({ error: 'Трек с таким ID не найден' });
        }

        return res.status(200).json({ message: 'Трек успешно удален' });
    } catch (error) {
        console.error('Ошибка при удалении трека из БД:', error);
        return res.status(500).json({ error: 'Ошибка сервера при удалении трека' });
    }
};

const updateMusic = (req, res) => {
    try {
        const id = Number(req.params.id || req.query.id || req.body?.id);

        if (!id || isNaN(id)) {
            return res.status(400).json({ error: 'ID должен быть числом и передан в URL (/music/:id)' });
        }

        const track = db.prepare('SELECT * FROM tracks WHERE id = ?').get(id);
        if (!track) {
            return res.status(404).json({ error: 'Трек с таким ID не найден' });
        }

        const { title, artist, duration, genre } = req.body || {};

        if (title === undefined && artist === undefined && duration === undefined && genre === undefined) {
            return res.status(400).json({
                error: 'Передайте хотя бы одно поле для обновления (title, artist, duration, genre)'
            });
        }

        const updates = {};
        if (title !== undefined) {
            if (typeof title !== 'string' || !title.trim()) {
                return res.status(400).json({ error: 'Поле title не должно быть пустым' });
            }
            updates.title = title.trim();
        }

        if (artist !== undefined) {
            if (typeof artist !== 'string' || !artist.trim()) {
                return res.status(400).json({ error: 'Поле artist не должно быть пустым' });
            }
            updates.artist = artist.trim();
        }

        if (genre !== undefined) {
            if (typeof genre !== 'string' || !genre.trim()) {
                return res.status(400).json({ error: 'Поле genre не должно быть пустым' });
            }
            updates.genre = genre.trim();
        }

        if (duration !== undefined) {
            const durationRegex = /^\d{1,2}:\d{2}$/;
            const durationStr = String(duration).trim();
            if (!durationRegex.test(durationStr)) {
                return res.status(400).json({
                    error: `Неверный формат duration: "${duration}". Ожидается формат М:СС (например, "3:45")`
                });
            }
            updates.duration = durationStr;
        }

        const updatedTitle = updates.title !== undefined ? updates.title : track.title;
        const updatedArtist = updates.artist !== undefined ? updates.artist : track.artist;
        const updatedDuration = updates.duration !== undefined ? updates.duration : track.duration;
        const updatedGenre = updates.genre !== undefined ? updates.genre : track.genre;

        db.prepare(
            'UPDATE tracks SET title = ?, artist = ?, duration = ?, genre = ? WHERE id = ?'
        ).run(updatedTitle, updatedArtist, updatedDuration, updatedGenre, id);

        const updatedTrack = db.prepare('SELECT * FROM tracks WHERE id = ?').get(id);

        return res.status(200).json({
            message: 'Трек успешно изменен',
            data: updatedTrack
        });
    } catch (error) {
        console.error('Ошибка изменения трека в БД:', error);
        return res.status(500).json({ error: 'Ошибка сервера при изменении трека' });
    }
};


const getFavoriteTracks = (req, res) => {
    try {
        const userId = Number(req.params.userId);
        if (!userId || isNaN(userId)) {
            return res.status(400).json({ error: 'Некорректный userId' });
        }

        const user = db.prepare('SELECT id, name FROM users WHERE id = ?').get(userId);
        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        const favorites = db.prepare(`
            SELECT t.*, ft.created_at as liked_at
            FROM favorite_tracks ft
            JOIN tracks t ON ft.track_id = t.id
            WHERE ft.user_id = ?
            ORDER BY ft.created_at DESC
        `).all(userId);

        res.json({
            userId: user.id,
            userName: user.name,
            favoritesCount: favorites.length,
            favorites
        });
    } catch (error) {
        console.error('Ошибка получения избранных треков:', error);
        res.status(500).json({ error: 'Ошибка сервера при получении избранного' });
    }
};

const addFavoriteTrack = (req, res) => {
    try {
        const userId = Number(req.params.userId);
        const trackId = Number(req.body.trackId || req.params.trackId);

        if (!userId || isNaN(userId)) {
            return res.status(400).json({ error: 'Некорректный userId' });
        }
        if (!trackId || isNaN(trackId)) {
            return res.status(400).json({ error: 'Некорректный trackId. Передайте его в body {"trackId": ...} или в URL' });
        }

        const user = db.prepare('SELECT id FROM users WHERE id = ?').get(userId);
        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        const track = db.prepare('SELECT * FROM tracks WHERE id = ?').get(trackId);
        if (!track) {
            return res.status(404).json({ error: 'Трек не найден' });
        }

        const existing = db.prepare('SELECT * FROM favorite_tracks WHERE user_id = ? AND track_id = ?').get(userId, trackId);
        if (existing) {
            return res.status(409).json({ message: 'Трек уже добавлен в избранное', track });
        }

        db.prepare('INSERT INTO favorite_tracks (user_id, track_id) VALUES (?, ?)').run(userId, trackId);

        res.status(201).json({
            message: 'Трек добавлен в избранное',
            track
        });
    } catch (error) {
        console.error('Ошибка добавления трека в избранное:', error);
        res.status(500).json({ error: 'Ошибка сервера при добавлении в избранное' });
    }
};

const removeFavoriteTrack = (req, res) => {
    try {
        const userId = Number(req.params.userId);
        const trackId = Number(req.params.trackId);

        if (!userId || isNaN(userId)) {
            return res.status(400).json({ error: 'Некорректный userId' });
        }
        if (!trackId || isNaN(trackId)) {
            return res.status(400).json({ error: 'Некорректный trackId' });
        }

        const info = db.prepare('DELETE FROM favorite_tracks WHERE user_id = ? AND track_id = ?').run(userId, trackId);

        if (info.changes === 0) {
            return res.status(404).json({ error: 'Трек не найден в списке избранных у этого пользователя' });
        }

        res.status(200).json({ message: 'Трек удален из избранного' });
    } catch (error) {
        console.error('Ошибка удаления трека из избранного:', error);
        res.status(500).json({ error: 'Ошибка сервера при удалении из избранного' });
    }
};

module.exports = {
    getJson,
    getUsers,
    getUser,
    createUser,
    getMusic,
    getMusicById,
    createMusic,
    deleteMusic,
    updateMusic,
    getFavoriteTracks,
    addFavoriteTrack,
    removeFavoriteTrack
};
