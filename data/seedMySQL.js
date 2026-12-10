const fs = require('fs');
const path = require('path');
const db = require('./mySQL');

const seed = async () => {
    try {
        const raw = fs.readFileSync(path.join(__dirname, 'music.json'), 'utf8');
        const tracks = JSON.parse(raw);

        for (const t of tracks) {
            await db.query(
                "INSERT INTO tracks (title, artist, duration, genre) VALUES (?, ?, ?, ?)",
                [t.title, t.artist, t.duration, t.genre]
            );
        }
        console.log("Данные добавлены в MySQL!");
        process.exit();
    } catch (e) {
        console.log(e);
        process.exit(1);
    }
};

seed();
