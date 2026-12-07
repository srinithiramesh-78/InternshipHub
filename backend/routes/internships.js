const express = require('express');
const router = express.Router();

let internships = [
    {
        id: 1,
        title: "Frontend Intern",
        domain: "Full Stack Development",
        location: "Remote",
        company: "Tech Solutions",
        openings: 3
    },
    {
        id: 2,
        title: "UI/UX Intern",
        domain: "UI/UX Design",
        location: "India",
        company: "Creative Studio",
        openings: 2
    }
];

// GET all internships with pagination
router.get('/', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const startIndex = (page - 1) * limit;
    const paginatedData = internships.slice(startIndex, startIndex + limit);

    res.json({
        success: true,
        page,
        limit,
        total: internships.length,
        data: paginatedData
    });
});

// GET internship by ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const internship = internships.find(item => item.id === id);

    if (!internship) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    res.json({
        success: true,
        data: internship
    });
});

// POST - Create internship
router.post('/', (req, res) => {
    const { title, domain, location, company, openings } = req.body;

    if (
        !title || typeof title !== 'string' ||
        !domain || typeof domain !== 'string' ||
        !location || typeof location !== 'string' ||
        !company || typeof company !== 'string' ||
        !Number.isInteger(openings) || openings <= 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid input. All fields are required and openings must be a positive integer."
        });
    }

    const newInternship = {
        id: internships.length > 0
            ? Math.max(...internships.map(item => item.id)) + 1
            : 1,
        title,
        domain,
        location,
        company,
        openings
    };

    internships.push(newInternship);

    res.status(201).json({
        success: true,
        message: "Internship created successfully",
        data: newInternship
    });
});

// PUT - Update internship
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const internship = internships.find(item => item.id === id);

    if (!internship) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    const { title, domain, location, company, openings } = req.body;

    if (
        !title || typeof title !== 'string' ||
        !domain || typeof domain !== 'string' ||
        !location || typeof location !== 'string' ||
        !company || typeof company !== 'string' ||
        !Number.isInteger(openings) || openings <= 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid internship details"
        });
    }

    internship.title = title;
    internship.domain = domain;
    internship.location = location;
    internship.company = company;
    internship.openings = openings;

    res.json({
        success: true,
        message: "Internship updated successfully",
        data: internship
    });
});

// DELETE - Delete internship
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = internships.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    internships.splice(index, 1);

    res.json({
        success: true,
        message: "Internship deleted successfully"
    });
});

module.exports = router;