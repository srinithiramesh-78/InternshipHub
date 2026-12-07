const express = require('express');
const db = require('./database/db');
const app = express();

const internshipRoutes = require('./routes/internships');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('InternshipHub API is running!');
});

app.use('/api/internships', internshipRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});