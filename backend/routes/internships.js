const express = require('express');
const router = express.Router();
const db = require('../database/db');

// GET - All internships with pagination
router.get('/', (req, res) => {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 5));
    const offset = (page - 1) * limit;

    const data = db.prepare(
        'SELECT * FROM internships LIMIT ? OFFSET ?'
    ).all(limit, offset);

    const total = db.prepare(
        'SELECT COUNT(*) AS count FROM internships'
    ).get().count;

    res.json({
        success: true,
        page,
        limit,
        total,
        data
    });
});

// GET - Internship by ID
router.get('/:id', (req, res) => {
    const internship = db.prepare(
        'SELECT * FROM internships WHERE id = ?'
    ).get(req.params.id);

    if (!internship) {
        return res.status(404).json({
            success: false,
            message: 'Internship not found'
        });
    }

    res.json({
        success: true,
        data: internship
    });
});
// POST - Create internship
router.post('/', (req, res) => {
    const { id, title, domain, mode, duration_weeks, applications_open } = req.body;

    if (
        typeof id !== 'string' || !id.trim() ||
        typeof title !== 'string' || !title.trim() ||
        typeof domain !== 'string' || !domain.trim() ||
        typeof mode !== 'string' || !mode.trim() ||
        !Number.isInteger(duration_weeks) || duration_weeks <= 0 ||
        ![0, 1].includes(applications_open)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Invalid internship details'
        });
    }

    try {
        db.prepare(`
            INSERT INTO internships
            (id, title, domain, mode, duration_weeks, applications_open)
            VALUES (?, ?, ?, ?, ?, ?)
        `).run(
            id.trim(),
            title.trim(),
            domain.trim(),
            mode.trim(),
            duration_weeks,
            applications_open
        );

        res.status(201).json({
            success: true,
            message: 'Internship created successfully'
        });
    } catch (error) {
        res.status(409).json({
            success: false,
            message: 'Internship ID already exists or data conflicts'
        });
    }
});
// PUT - Update internship
router.put('/:id', (req, res) => {
    const { title, domain, mode, duration_weeks, applications_open } = req.body;

    if (
        typeof title !== 'string' || !title.trim() ||
        typeof domain !== 'string' || !domain.trim() ||
        typeof mode !== 'string' || !mode.trim() ||
        !Number.isInteger(duration_weeks) || duration_weeks <= 0 ||
        ![0, 1].includes(applications_open)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Invalid internship details'
        });
    }

    const result = db.prepare(`
        UPDATE internships
        SET title = ?, domain = ?, mode = ?,
            duration_weeks = ?, applications_open = ?
        WHERE id = ?
    `).run(
        title.trim(),
        domain.trim(),
        mode.trim(),
        duration_weeks,
        applications_open,
        req.params.id
    );

    if (result.changes === 0) {
        return res.status(404).json({
            success: false,
            message: 'Internship not found'
        });
    }

    res.json({
        success: true,
        message: 'Internship updated successfully'
    });
});// DELETE - Delete internship
router.delete('/:id', (req, res) => {
    const result = db.prepare(
        'DELETE FROM internships WHERE id = ?'
    ).run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            success: false,
            message: 'Internship not found'
        });
    }

    res.json({
        success: true,
        message: 'Internship deleted successfully'
    });
});

module.exports = router;