const mockDb = {
    query: jest.fn()
};

jest.mock('mysql2', () => ({
    createPool: jest.fn(() => ({
        promise: jest.fn(() => mockDb)
    }))
}));

const mysql = require('mysql2');
const Database = require('../patterns/Database');

describe('Database Singleton Pattern', () => {

    test('should return the same database instance', () => {
        const first = Database.getInstance();
        const second = Database.getInstance();

        expect(first).toBe(second);
        expect(mysql.createPool).toHaveBeenCalledTimes(1);
    });

    test('should return the database connection', () => {
        const database = Database.getInstance();

        expect(database.getConnection()).toBe(mockDb);
    });

});