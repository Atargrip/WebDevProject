const { DataTypes } = require("sequelize");
const sequelize = require("../data/Sequelize");

const Track = sequelize.define("Track", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    artist: {
        type: DataTypes.STRING,
        allowNull: false
    },
    duration: {
        type: DataTypes.STRING,
        allowNull: true
    },
    genre: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: "tracks",
    timestamps: false
});

module.exports = Track;
