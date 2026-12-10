const mysql = require("mysql2");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    database: "musicAPI",
    password: "aaaa"
});

module.exports = pool.promise();
