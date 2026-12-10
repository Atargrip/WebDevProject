const Handlebars = require('handlebars');
const {handle} = require("express/lib/application");

const getTime = function () {
    const myDate = new Date();
    const hour = myDate.getHours();
    let minute = myDate.getMinutes();
    let second = myDate.getSeconds();
    if (minute < 10) {
        minute = "0" + minute;
    }
    if (second < 10) {
        second = "0" + second;
    }
    return `Текущее время: ${hour}:${minute}:${second}`;
};

const listOfItems = function (array) {

    let result = "";
    for (let i = 0; i < array.length; i++) {
        result += `<li>${array[i]}</li>`;
    }
    return new Handlebars.SafeString(`<ul>${result}</ul>`);
};

module.exports = {
    getTime,
    listOfItems,
};