# BugTracker — Full-Stack Bug Tracking System

A full-stack bug tracking and project management application built using **Java, Spring Boot, React, and MySQL**. The application helps teams manage projects, report bugs, assign developers, track progress, and collaborate through comments.

## Features

### Authentication and Authorization
- User registration and login.
- JWT-based authentication.
- Role-based access control.
- Three roles: Admin, Manager, and Developer.

### Project Management
- Create and manage projects.
- View project information.
- Organize bugs by project.

### Bug Management
- Create, edit, and delete bugs.
- Assign bugs to developers.
- Set bug priorities:
  - LOW
  - MEDIUM
  - HIGH
  - CRITICAL
- Track bug statuses:
  - OPEN
  - IN_PROGRESS
  - RESOLVED
  - CLOSED
- Search and filter bugs.

### Kanban Board
- Four status-based columns.
- Update bug status directly from the board.
- View assigned developers, projects, and priorities.

### Dashboard and Analytics
- Total bug statistics.
- Open, in-progress, resolved, and closed bug counts.
- Critical bug count.
- Visual charts for:
  - Bugs by status.
  - Bugs by priority.
  - Bugs by project.

### Comments and Collaboration
- Add comments to bugs.
- View discussions across authorized roles.

## Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS
- JavaScript
- Axios
- React Router
- Lucide React
- Recharts

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT Authentication
- Maven

### Database
- MySQL

## User Roles

| Role | Responsibilities |
|---|---|
| Admin | Manage users, projects, bugs, and assignments |
| Manager | Manage projects, bugs, and developer assignments |
| Developer | View assigned bugs, update statuses, and participate in discussions |

## Project Structure

```text
bugtracker/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── App.jsx
│   │   ├── BugsSection.jsx
│   │   └── KanbanBoard.jsx
│   └── package.json
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/tracker/bugtracker/
│       └── resources/
│
├── pom.xml
└── README.md
```

## Installation and Setup

### Prerequisites
- Java JDK
- Maven
- Node.js and npm
- MySQL

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd bugtracker
```

### 2. Configure the Database

Create a MySQL database and configure the database URL, username, and password in:

```text
src/main/resources/application.properties
```

Use your own database credentials. Do not commit passwords or other secrets to GitHub.

### 3. Start the Backend

From the project root:

```bash
./mvnw clean install
./mvnw spring-boot:run
```

Backend runs at:

```text
http://localhost:8080
```

### 4. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Application Screenshots

Add screenshots of the following sections here:

- Login and Registration
- Admin Dashboard
- Manager Dashboard
- Developer Dashboard
- Project Management
- Bug Management
- Kanban Board
- Analytics and Charts
- Bug Comments

## Future Improvements

- Email notifications.
- Advanced reporting and analytics.
- File attachments for bug reports.
- Automated testing.
- Production deployment.

## Author

**Shounak Ghosh Dastidar**

B.Tech — Computer Science and Engineering (AI & ML)

Netaji Subhash Engineering College

GitHub: [Your GitHub Profile](https://github.com/)

---

*Developed as a full-stack software engineering project.*