const mysql = require('mysql2');

class Database {
    constructor() {
        this.pool = mysql.createPool({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'student_task_tracker'
        });
    }

    static getInstance() {
        if (!Database.instance) {
            Database.instance = new Database();
        }

        return Database.instance;
    }

    getConnection() {
        return this.pool.promise();
    }
}

module.exports = Database;