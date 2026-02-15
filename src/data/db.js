const config = require("../config");
const seedData = require("./seed");
const DbService = require("../services/db-service");

const db = new DbService(config.dbFilePath, seedData);

module.exports = db;
