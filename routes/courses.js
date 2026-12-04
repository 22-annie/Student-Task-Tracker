const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all courses
router.get('/', async (req, res) => {
    try {
        const [courses] = await db.query('SELECT * FROM courses');
        res.json(courses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add a course
router.post('/', async (req, res) => {
    try {
        const { name, code } = req.body;

        const [result] = await db.query(
            'INSERT INTO courses (name, code) VALUES (?, ?)',
            [name, code]
        );

        res.status(201).json({
            message: 'Course added successfully',
            id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a course
router.put('/:id', async (req, res) => {
    try {
        const { name, code } = req.body;

        await db.query(
            'UPDATE courses SET name = ?, code = ? WHERE id = ?',
            [name, code, req.params.id]
        );

        res.json({ message: 'Course updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete a course
router.delete('/:id', async (req, res) => {
    try {
        await db.query(
            'DELETE FROM courses WHERE id = ?',
            [req.params.id]
        );

        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;