const { Sequelize } = require("sequelize");


// const sequelize = new Sequelize("musicAPI","root","aaaa",
//   {
//     host: process.env.MYSQL_HOST || "localhost",
//     dialect: "mysql",
//     logging: false,
//     define: {
//       timestamps: false
//     }
//   }
// );


const path = require("path");
const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: path.join(__dirname, "database.sqlite"),
    define: {
        timestamps: false
    }
});

module.exports = sequelize;
