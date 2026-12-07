const express = require('express');
const router = express.Router();
const db = require('../database/db');

// GET all internships with pagination
router.get('/', (req, res) => {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 5));

    const offset = (page - 1) * limit;

    const data = db.prepare(`
        SELECT * FROM internships
        LIMIT ? OFFSET ?
    `).all(limit, offset);

    const total = db.prepare(`
        SELECT COUNT(*) AS count FROM internships
    `).get().count;

    res.json({
        success: true,
        page,
        limit,
        total,
        data
    });
});

// GET internship by ID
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

    res.json({ success: true, data: internship });
});

module.exports = router;