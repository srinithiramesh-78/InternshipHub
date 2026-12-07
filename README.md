# InternshipHub – Responsive Internship Board

## 📌 About the Project

InternshipHub is a responsive internship listing website that helps students explore internship opportunities across different domains. Users can search, filter, view internship details, and submit internship applications.

The project includes a REST API built using Node.js and Express.js with SQLite database integration for storing and managing internship records and applications.

## ✨ Features

### Frontend
- Responsive design for mobile, tablet, and desktop.
- Dynamic internship listings fetched from the REST API.
- Search internships by title, domain, and mode.
- Filter internships by domain.
- Display internship statistics.
- Loading and error messages.
- Retry option when API loading fails.
- Internship application form.
- Client-side form validation.

### Backend
- REST API using Node.js and Express.js.
- Retrieve all internships.
- Retrieve internship details by ID.
- Pagination support.
- Submit internship applications.
- Server-side input validation.
- Duplicate application prevention.
- Closed internship application protection.
- SQLite database integration.
- Persistent data storage.

### Security
- Helmet for secure HTTP headers.
- Express Rate Limit to prevent excessive API requests.
- Parameterized SQL queries to prevent SQL injection.
- JSON request size limitation.
- Client-side and server-side validation.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Node.js
- Express.js
- SQLite
- better-sqlite3
- Helmet
- express-rate-limit
- CORS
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
│   │   ├── internships.js
│   │   └── applications.js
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
| POST | /api/applications | Submit an internship application |

### Pagination Example

`GET /api/internships?page=1&limit=5`

## 📝 Application Validation

- Applicant name must contain 2–50 characters.
- Valid email address is required.
- Duplicate applications are not allowed for the same internship and email.
- Applications are accepted only for open internships.

## 🔐 Security Implementation

- Helmet security headers.
- General API rate limit: 100 requests per 15 minutes.
- Application submission rate limit: 5 requests per 15 minutes.
- Parameterized SQL queries.
- Input validation on both frontend and backend.

## 🧪 API Testing

The application API was tested using PowerShell.

| Test Case | Expected Status | Result |
|---|---|---|
| Valid application | 201 | Passed |
| Duplicate application | 409 | Passed |
| Invalid application details | 400 | Passed |
| Closed internship application | 400 | Passed |

Database persistence was verified by checking saved application records.

## 📱 Responsive Testing

- Mobile: 360px
- Tablet: 768px
- Desktop: 1366px

## 🌐 Live Demo

[Visit InternshipHub](https://srinithiramesh-78.github.io/InternshipHub/)

Note: The GitHub Pages demo hosts the frontend. The local backend API requires the backend server to be running.

## 🎯 Project Objective

To develop a user-friendly internship platform with a responsive frontend, database-connected REST API, secure application submission, and reliable data management.

## 👩‍💻 Developed By

InternshipHub Project