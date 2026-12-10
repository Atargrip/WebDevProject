const path = require('path');
const express = require('express');
const expressHbs = require("express-handlebars");
const pageRoutes = require('./routes/page.routes');
const apiRoutes = require('./routes/api.routes');
const mongoRoutes = require('./routes/mongo.routes');
const mysql = require('./routes/api.mysql.routes');
const helpers = require('./controllers/helpers');
const sequelizeRoutes = require('./routes/api.sequelize.routes');
const authRoutes = require('./routes/auth.routes');


const app = express();

app.engine("hbs", expressHbs.engine({
    layoutsDir: path.join(__dirname, "views/layouts"),
    partialsDir: path.join(__dirname, "views/partials"),
    defaultLayout: "layout",
    extname: "hbs",
    helpers: helpers
}));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname, 'views/static')));

app.use('/', pageRoutes);
app.use('/api', apiRoutes);
app.use('/', apiRoutes);
app.use('/mongoapi', mongoRoutes);
app.use('/mysql', mysql);
app.use('/sequelize', sequelizeRoutes);
app.use('/', authRoutes);


app.use((req, res) => {
    res.status(404).send('404 Not Found');
});

module.exports = app;
