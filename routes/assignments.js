/**
 * @swagger
 * tags:
 *   name: Assignments
 *   description: Assignment management APIs
 *
 * /api/assignments:
 *   get:
 *     summary: Get all assignments
 *     tags: [Assignments]
 *     responses:
 *       200:
 *         description: List of assignments
 *
 *   post:
 *     summary: Create an assignment
 *     tags: [Assignments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, course_id, deadline]
 *             properties:
 *               title:
 *                 type: string
 *               course_id:
 *                 type: integer
 *               deadline:
 *                 type: string
 *                 format: date
 *               status:
 *                 type: string
 *                 enum: [Pending, In Progress, Completed]
 *     responses:
 *       201:
 *         description: Assignment created
 *
 * /api/assignments/{id}:
 *   put:
 *     summary: Update an assignment
 *     tags: [Assignments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Assignment updated
 *
 *   delete:
 *     summary: Delete an assignment
 *     tags: [Assignments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Assignment deleted
 */
const express = require('express');
const router = express.Router();
const db = require('../config/db');
const AssignmentFactory = require('../patterns/AssignmentFactory');
const DeadlineStrategy = require('../patterns/DeadlineStrategy');

// Get all assignments
router.get('/', async (req, res) => {
    try {
        const [assignments] = await db.query(`
           SELECT assignments.id, assignments.title, assignments.course_id,
       DATE_FORMAT(assignments.deadline, '%Y-%m-%d') AS deadline,
       assignments.status, courses.name AS course_name
FROM assignments
LEFT JOIN courses ON assignments.course_id = courses.id
        `);

        const updatedAssignments = assignments.map(assignment => ({
            ...assignment,
            deadline_status: DeadlineStrategy.getDeadlineStatus(
                assignment.deadline,
                assignment.status
            )
        }));

        res.json(updatedAssignments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add an assignment
router.post('/', async (req, res) => {
    try {
        const assignment = AssignmentFactory.createAssignment(req.body);

        const [result] = await db.query(
            `INSERT INTO assignments (title, course_id, deadline, status)
             VALUES (?, ?, ?, ?)`,
            [
                assignment.title,
                assignment.course_id,
                assignment.deadline,
                assignment.status
            ]
        );

        res.status(201).json({
            message: 'Assignment added successfully',
            id: result.insertId
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Update assignment
router.put('/:id', async (req, res) => {
    try {
        const assignment = AssignmentFactory.createAssignment(req.body);

        await db.query(
            `UPDATE assignments
             SET title = ?, course_id = ?, deadline = ?, status = ?
             WHERE id = ?`,
            [
                assignment.title,
                assignment.course_id,
                assignment.deadline,
                assignment.status,
                req.params.id
            ]
        );

        res.json({ message: 'Assignment updated successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete assignment
router.delete('/:id', async (req, res) => {
    try {
        await db.query(
            'DELETE FROM assignments WHERE id = ?',
            [req.params.id]
        );

        res.json({ message: 'Assignment deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;