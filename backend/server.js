const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const db = require('./database/db');
const { rateLimit } = require('express-rate-limit');

const app = express();
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

const applicationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many applications. Please try again later."
    }
});
app.use(helmet());

const internshipRoutes = require('./routes/internships');
const applicationRoutes = require('./routes/applications');

app.use(cors({
    origin: [
        'http://127.0.0.1:5500',
        'http://localhost:5500'
    ]
}));

app.use(express.json({ limit: '10kb' }));

app.get('/', (req, res) => {
    res.send('InternshipHub API is running!');
});

app.use('/api/', apiLimiter);
app.use('/api/internships', internshipRoutes);
app.use('/api/applications', applicationLimiter, applicationRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});