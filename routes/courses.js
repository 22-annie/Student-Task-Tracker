/**
 * @swagger
 * tags:
 *   name: Courses
 *   description: Course management APIs
 *
 * /api/courses:
 *   get:
 *     summary: Get all courses
 *     tags: [Courses]
 *     responses:
 *       200:
 *         description: List of courses
 *
 *   post:
 *     summary: Add a new course
 *     tags: [Courses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, code]
 *             properties:
 *               name:
 *                 type: string
 *               code:
 *                 type: string
 *     responses:
 *       201:
 *         description: Course added successfully
 *
 * /api/courses/{id}:
 *   put:
 *     summary: Update a course
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Course updated
 *
 *   delete:
 *     summary: Delete a course
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Course deleted
 */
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