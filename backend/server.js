const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const db = require('./database/db');
const { rateLimit } = require('express-rate-limit');

const { createLogger, requestLogger } = require('./src/logger');
const { requestId } = require('./src/request-id');
const { healthRouter } = require('./src/health');

const logger = createLogger({
    level: process.env.LOG_LEVEL || 'info'
});

const app = express();

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.'
    }
});

const applicationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
        success: false,
        message: 'Too many applications. Please try again later.'
    }
});

app.use(helmet());

app.use(cors({
    origin: [
        'http://127.0.0.1:5500',
        'http://localhost:5500'
    ]
}));

app.use(express.json({ limit: '10kb' }));

app.use(requestId());
app.use(requestLogger(logger));

const internshipRoutes = require('./routes/internships');
const applicationRoutes = require('./routes/applications');

app.get('/', (req, res) => {
    res.send('InternshipHub API is running!');
});

app.use('/api', healthRouter(db));

app.use('/api/', apiLimiter);
app.use('/api/internships', internshipRoutes);
app.use('/api/applications', applicationLimiter, applicationRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    logger.info('Server started', {
        port: PORT
    });
});
