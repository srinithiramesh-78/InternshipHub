# InternshipHub – Production-Ready Internship Board

## 📌 About the Project

InternshipHub is a responsive full-stack internship listing platform that helps students explore internship opportunities across different domains.

Users can search and filter internships, view available opportunities, and submit applications through an interactive interface.

The application uses a REST API built with Node.js and Express.js, with SQLite database integration for persistent data storage.

## ✨ Key Features

### Frontend
- Responsive design for desktop, tablet, and mobile.
- Dynamic internship listings.
- Search by internship title, domain, and mode.
- Filter internships by domain.
- Dashboard statistics.
- Loading and error messages.
- Retry functionality.
- Internship application form.
- Form validation.
- Application success and error notifications.

### Backend
- REST API using Node.js and Express.js.
- Retrieve all internships.
- Retrieve internship details by ID.
- Pagination support.
- Submit internship applications.
- Server-side input validation.
- Duplicate application prevention.
- Closed internship protection.
- SQLite database integration.
- Persistent data storage.

### Security
- Helmet security headers.
- Express Rate Limit.
- Parameterized SQL queries.
- JSON request size limitation.
- Server-side validation.
- Duplicate application protection.

### Production Readiness
- Structured JSON request logging.
- Sensitive information redaction in logs.
- Unique request IDs.
- Application health check.
- Database readiness check.
- Error and request status monitoring.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- SQLite
- better-sqlite3
- Helmet
- express-rate-limit
- CORS
- Visual Studio Code

## 📂 Project Structure

```text
InternshipHub/
├── backend/
│   ├── database/
│   │   ├── db.js
│   │   └── internshiphub.db
│   ├── routes/
│   │   ├── internships.js
│   │   └── applications.js
│   ├── src/
│   │   ├── logger.js
│   │   ├── request-id.js
│   │   └── health.js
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

## 🚀 How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/srinithiramesh-78/InternshipHub.git
```

### 2. Open the Project

Open the InternshipHub folder in Visual Studio Code.

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Start the Backend Server

```bash
node server.js
```

The backend server runs on:

`http://localhost:5000`

### 5. Start the Frontend

Open the project folder and run `index.html` using the VS Code Live Server extension.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/internships | Retrieve all internships |
| GET | /api/internships/:id | Retrieve internship by ID |
| POST | /api/applications | Submit an application |
| GET | /api/health | Check server health |
| GET | /api/ready | Check database readiness |

### Pagination Example

`GET /api/internships?page=1&limit=5`

## 🔐 Security Implementation

- Helmet for HTTP security headers.
- General API rate limit: 100 requests per 15 minutes.
- Application rate limit: 5 requests per 15 minutes.
- Parameterized SQL queries.
- Input validation.
- JSON payload size restriction.
- Duplicate application prevention.

## 📊 Logging and Monitoring

The application includes structured JSON logging to monitor incoming requests.

Logged information includes:
- Request method.
- Request path.
- HTTP status code.
- Request duration.
- Unique request ID.
- Timestamp.

Sensitive information is redacted from logged fields.

## 🩺 Health Checks

Two monitoring endpoints are implemented:

- `/api/health` – Checks whether the application is running.
- `/api/ready` – Checks whether the database is ready.

## 🧪 Testing and Validation

The following application scenarios were tested:

| Test Case | Expected Status | Result |
|---|---|---|
| Valid application | 201 | Passed |
| Duplicate application | 409 | Passed |
| Invalid application details | 400 | Passed |
| Closed internship application | 400 | Passed |
| Internship retrieval | 200 | Passed |
| Health check | 200 | Passed |
| Database readiness | 200 | Passed |

### Responsive Testing

The interface was checked in desktop and mobile layouts.

### Accessibility Testing

Basic keyboard navigation was checked using the Tab key.

### Functional Testing

- Internship listing.
- Search functionality.
- Domain filtering.
- Application submission.
- Duplicate application prevention.
- Closed internship protection.

## 🌐 Live Demo

[Visit InternshipHub](https://srinithiramesh-78.github.io/InternshipHub/)

**Note:** GitHub Pages hosts the frontend. The backend API must be running separately for API-dependent features.

## 🎯 Project Objective

To develop a secure, responsive, and user-friendly internship platform using modern web technologies, REST API integration, and database management.

## 🚀 Future Enhancements

- Deploy the backend API to a cloud platform.
- Add student authentication.
- Add an administrator dashboard.
- Introduce advanced internship recommendations.
- Add application tracking.

## 👩‍💻 Developed By

InternshipHub Project