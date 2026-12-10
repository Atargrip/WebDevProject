require('dotenv').config();
const app = require('./app');
const connectMongo = require('./data/mongodb');
const sequelize = require('./data/Sequelize');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectMongo();

        await sequelize.sync().catch((err) => {console.log("sequelize:",err)});
        console.log('Sequelize успешно подключен к базе данных.');

        app.listen(PORT, () => {
            console.log(`Server started: http://localhost:${PORT}`);
            console.log(`SQLite API:  http://localhost:${PORT}/api`);
            console.log(`MongoDB API: http://localhost:${PORT}/mongoapi`);
            console.log(`MySQL UI:    http://localhost:${PORT}/mysql`);
            console.log(`MySQL API:   http://localhost:${PORT}/mysql/music`);
            console.log(`MySQL API:   http://localhost:${PORT}/sequelize`);
        });
    } catch (error) {
        console.error('Ошибка запуска сервера:', error);
    }
}

startServer();
