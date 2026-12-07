const express = require('express');
const router = express.Router();
const db = require('../database/db');

router.post('/', (req, res) => {
    const { internship_id, applicant_name, applicant_email } = req.body;

    if (
        typeof internship_id !== 'string' ||
        typeof applicant_name !== 'string' ||
        applicant_name.trim().length < 2 ||
        applicant_name.trim().length > 50 ||
        typeof applicant_email !== 'string' ||
        applicant_email.length > 100 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicant_email.trim())
    ) {
        return res.status(400).json({
            success: false,
            message: 'Please provide valid application details.'
        });
    }

    const internship = db.prepare(
        'SELECT * FROM internships WHERE id = ?'
    ).get(internship_id);

    if (!internship) {
        return res.status(404).json({
            success: false,
            message: 'Internship not found.'
        });
    }

    if (internship.applications_open !== 1) {
        return res.status(400).json({
            success: false,
            message: 'Applications are closed.'
        });
    }

    try {
        const result = db.prepare(`
            INSERT INTO applications
            (internship_id, applicant_name, applicant_email)
            VALUES (?, ?, ?)
        `).run(
            internship_id,
            applicant_name.trim(),
            applicant_email.trim().toLowerCase()
        );

        res.status(201).json({
            success: true,
            message: 'Application submitted successfully!',
            applicationId: result.lastInsertRowid
        });

    } catch (error) {
        if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({
                success: false,
                message: 'You have already applied for this internship.'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Unable to submit application.'
        });
    }
});

module.exports = router;