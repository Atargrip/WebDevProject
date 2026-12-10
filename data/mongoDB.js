const mongoose = require('mongoose');

const connectMongo = async () => {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/music_streaming_db';
        await mongoose.connect(uri);
        console.log('MongoDB (Mongoose) успешно подключена к', uri);
    } catch (error) {
        console.error('Ошибка подключения к MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectMongo;
