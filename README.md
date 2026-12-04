# Student Assignment & Task Tracker

A web-based application for university students to manage courses, assignments, deadlines, and task completion status.

## Features

- **Course Management:** Add, edit, view, and delete courses.
- **Assignment Management:** Create, update, view, and delete assignments.
- **Deadline Tracking:** Identify overdue and on-track assignments.
- **Status Management:** Track assignments as Pending, In Progress, or Completed.
- **Dashboard:** View assignment statistics.
- **API Documentation:** Explore REST APIs using Swagger UI.

## Technologies Used

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MySQL
- Testing: Jest
- API Documentation: Swagger / OpenAPI
- Version Control: Git and GitHub
- CI: GitHub Actions

## Design Patterns

1. **Factory Pattern (Creational):** Creates and validates assignment objects.
2. **Singleton Pattern (Creational):** Maintains a single database instance.
3. **Strategy Pattern (Behavioral):** Determines assignment deadline status.

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/22-annie/Student-Task-Tracker.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Student-Task-Tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a MySQL database named `student_task_tracker` and configure the database connection in `patterns/Database.js`.

5. Start the server:

   ```bash
   node server.js
   ```

6. Open the application:

   `http://localhost:3000`

## API Documentation

Swagger UI:

`http://localhost:3000/api-docs`

## Running Tests

Run the unit tests using:

```bash
npm test
```

Run tests with coverage:

```bash
npx jest --coverage --runInBand
```

## Project Structure

- `config/` — Database and Swagger configuration
- `patterns/` — Design pattern implementations
- `routes/` — Course and assignment API routes
- `public/` — Frontend files
- `tests/` — Unit tests
- `.github/workflows/` — GitHub Actions CI workflow

## Author

Annie Akter  
Department of Computer Science and Engineering  
Rajshahi University of Engineering & Technology (RUET)