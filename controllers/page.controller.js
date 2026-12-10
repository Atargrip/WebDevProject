const fs = require('fs');
const path = require("node:path");

const htmlPath = path.join("./static/");

const getHtml = (req, res) => {
    res.render("index", {
        title: "Музыкальный Стриминг",
        subtitle: "Слушайте ваши любимые альбомы и треки онлайн",
        albums: [
            { title: "My Beautiful Dark Twisted Fantasy", artist: "Kanye West", year: 2010, genre: "Hip-Hop", cover: "🎵" },
            { title: "Watch The Throne", artist: "Kanye West & JAY-Z", year: 2011, genre: "Hip-Hop", cover: "👑" },
            { title: "Graduation", artist: "Kanye West", year: 2007, genre: "Hip-Hop", cover: "🎓" },
            { title: "The College Dropout", artist: "Kanye West", year: 2004, genre: "Hip-Hop", cover: "🐻" }
        ]
    });
};

const getContact = (req, res) => {
    res.render("./static/hbs/contact.hbs", {
        title: "Контакт",
        email: "Primer@example.com",
        phone: "+7 777 (777) 77-77"
    });
}

const getText = (req, res) => {
    res.send('Music Streaming API');
};

const getHello = (req, res) => {
    const name = req.query.name || 'Student';
    res.send(`Привет, ${name}!`);
};

module.exports = {
    getHtml,
    getContact,
    getText,
    getHello
};
