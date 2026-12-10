require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Track = require('../models/Track');

const seedTracks = async () => {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/music_streaming_db';
        await mongoose.connect(uri);
        console.log('Подключено к MongoDB...');

        const jsonPath = path.join(__dirname, 'music.json');
        const rawData = fs.readFileSync(jsonPath, 'utf8');
        const tracks = JSON.parse(rawData);

        // Убираем старый числовой id, чтобы MongoDB присвоила свой собственный _id
        const formattedTracks = tracks.map(({ id, ...track }) => track);

        // Очищаем коллекцию и заполняем заново
        await Track.deleteMany({});
        const inserted = await Track.insertMany(formattedTracks);

        console.log(`Успешно загружено ${inserted.length} треков в MongoDB!`);
        process.exit(0);
    } catch (error) {
        console.error('Ошибка сидирования данных:', error);
        process.exit(1);
    }
};

seedTracks();
