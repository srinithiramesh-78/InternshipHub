# InternshipHub – Responsive Internship Board

## 📌 About the Project

InternshipHub is a responsive internship listing website that helps students explore internship opportunities across different domains. Users can search, filter, and view internship details.

The project also includes a REST API built using Node.js and Express.js with SQLite database integration for storing and managing internship records.

## ✨ Features

### Frontend
- Responsive design for mobile, tablet, and desktop.
- Dynamic internship listings using JSON.
- Search internships by title and other details.
- Filter internships by domain.
- Display internship statistics.
- Empty-state message when no results are found.

### Backend
- REST API using Node.js and Express.js.
- Retrieve all internship records.
- Retrieve internship details by ID.
- Create new internship records.
- Update existing records.
- Delete internship records.
- Pagination support.
- Input validation and error handling.
- SQLite database integration.
- Persistent data storage.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Node.js
- Express.js
- SQLite
- better-sqlite3
- Visual Studio Code
- Postman

## 📂 Project Structure

```text
InternshipHub/
├── backend/
│   ├── database/
│   │   ├── db.js
│   │   ├── internshiphub.db
│   │   ├── internship-board-sample.sql
│   │   └── internship-records-sample.json
│   ├── routes/
│   │   └── internships.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── index.html
├── style.css
├── script.js
├── internships.json
├── package.json
└── README.md
```

## 🚀 How to Run the Frontend

1. Open the project folder in VS Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select Open with Live Server.

## ⚙️ How to Run the Backend

1. Open the project folder in VS Code.
2. Open the terminal.
3. Navigate to the backend folder:

```bash
cd backend
```

4. Install dependencies:

```bash
npm install
```

5. Start the server:

```bash
node server.js
```

6. Open the API:

`http://localhost:5000/api/internships`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/internships | Get all internships |
| GET | /api/internships/:id | Get internship by ID |
| POST | /api/internships | Create an internship |
| PUT | /api/internships/:id | Update an internship |
| DELETE | /api/internships/:id | Delete an internship |

### Pagination Example

`GET /api/internships?page=1&limit=5`

## 🧪 API Testing

API endpoints were tested using Postman.

- GET – 200 OK
- POST – 201 Created
- PUT – 200 OK
- DELETE – 200 OK
- Invalid input – 400 Bad Request

Database persistence was verified by restarting the server and checking the saved records.

## 📱 Responsive Testing

- Mobile: 360px
- Tablet: 768px
- Desktop: 1366px

## 🌐 Live Demo

[Visit InternshipHub](https://srinithiramesh-78.github.io/InternshipHub/)

## 🎯 Project Objective

To develop a user-friendly internship platform with a responsive frontend and a backend REST API that supports internship record management using a database.

## 👩‍💻 Developed By

InternshipHub Project