const Database = require('../patterns/Database');

const db = Database.getInstance().getConnection();

module.exports = db;