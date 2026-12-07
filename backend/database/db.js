const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'internshiphub.db');

const isNewDatabase = !fs.existsSync(dbPath);

const db = new Database(dbPath);

db.pragma('foreign_keys = ON');

if (isNewDatabase) {
    const schema = fs.readFileSync(
        path.join(__dirname, 'internship-board-sample.sql'),
        'utf8'
    );

    db.exec(schema);
}

console.log('SQLite database connected successfully!');

module.exports = db;